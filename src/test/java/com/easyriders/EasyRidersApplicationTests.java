package com.easyriders;

import com.easyriders.dto.BookingRequestDto;
import com.easyriders.dto.UserRegistrationDto;
import com.easyriders.entity.Booking;
import com.easyriders.entity.BookingStatus;
import com.easyriders.entity.Car;
import com.easyriders.exception.BusinessException;
import com.easyriders.repository.CarRepository;
import com.easyriders.service.BookingService;
import com.easyriders.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class EasyRidersApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserService userService;

    @Autowired
    private BookingService bookingService;

    @Autowired
    private CarRepository carRepository;

    @Test
    void homeAndFleetPagesLoadForGuests() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Easy Riders")));

        mockMvc.perform(get("/cars"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Fortuner")));
    }

    @Test
    void adminDashboardBlocksUnauthenticatedAndCustomerUsers() throws Exception {
        mockMvc.perform(get("/admin/dashboard"))
                .andExpect(status().is3xxRedirection());
    }

    @Test
    @WithMockUser(username = "rahul@easyriders.com", roles = "USER")
    void regularUserCannotAccessAdminEndpoints() throws Exception {
        mockMvc.perform(get("/admin/bookings"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/error/403"));

        mockMvc.perform(get("/api/admin/bookings"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(username = "admin@easyriders.com", roles = "ADMIN")
    void adminCanViewDashboardAndWhoBookedCars() throws Exception {
        mockMvc.perform(get("/admin/dashboard"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Admin Dashboard")));

        mockMvc.perform(get("/admin/bookings"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Rahul Sharma")));
    }

    @Test
    void registerBookPreventOverlapAndCancelFlow() {
        UserRegistrationDto reg = new UserRegistrationDto();
        reg.setFullName("Test Driver");
        reg.setEmail("driver.test@easyriders.com");
        reg.setPhone("+91 90000 11111");
        reg.setLicenseNumber("KA-01-2025-9999");
        reg.setPassword("secret123");
        reg.setConfirmPassword("secret123");

        userService.registerCustomer(reg);

        // Duplicate registration must be rejected
        assertThrows(BusinessException.class, () -> userService.registerCustomer(reg));

        Car freshCar = carRepository.save(new Car(
                "Mazda", "CX-5", 2025, "SUV", "Automatic", "Petrol", 5,
                "ER-TEST-777", new BigDecimal("80.00"), "Test Hub",
                "/images/cars/suv.svg", true, "Test vehicle"
        ));

        LocalDate start = LocalDate.now().plusDays(10);
        LocalDate end = LocalDate.now().plusDays(12); // 3 inclusive days

        BookingRequestDto req = new BookingRequestDto();
        req.setStartDate(start);
        req.setEndDate(end);
        req.setPickupLocation("Test Hub");
        req.setNotes("Window test");

        Booking created = bookingService.createBooking(freshCar.getId(), reg.getEmail(), req);
        assertEquals(3, created.getTotalDays());
        assertEquals(0, new BigDecimal("240.00").compareTo(created.getTotalPrice()));
        assertEquals(BookingStatus.CONFIRMED, created.getStatus());

        // Overlapping booking must be blocked
        BookingRequestDto overlap = new BookingRequestDto();
        overlap.setStartDate(start.plusDays(1));
        overlap.setEndDate(end.plusDays(2));
        overlap.setPickupLocation("Test Hub");
        assertThrows(BusinessException.class,
                () -> bookingService.createBooking(freshCar.getId(), reg.getEmail(), overlap));

        // Cancelling frees the window
        Booking cancelled = bookingService.cancelUserBooking(created.getId(), reg.getEmail());
        assertEquals(BookingStatus.CANCELLED, cancelled.getStatus());

        Booking rebooked = bookingService.createBooking(freshCar.getId(), reg.getEmail(), overlap);
        assertEquals(BookingStatus.CONFIRMED, rebooked.getStatus());
    }
}
