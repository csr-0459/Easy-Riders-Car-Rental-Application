package com.easyriders.controller.api;

import com.easyriders.dto.BookingApiResponse;
import com.easyriders.entity.BookingStatus;
import com.easyriders.entity.Car;
import com.easyriders.service.BookingService;
import com.easyriders.service.CarService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

/**
 * Clean REST API exposing Easy Riders fleet and booking data as JSON.
 */
@RestController
@RequestMapping("/api")
public class EasyRidersRestController {

    private final CarService carService;
    private final BookingService bookingService;

    public EasyRidersRestController(CarService carService, BookingService bookingService) {
        this.carService = carService;
        this.bookingService = bookingService;
    }

    @GetMapping("/cars")
    public List<Car> getCars(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String transmission,
            @RequestParam(required = false) String fuelType,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return carService.searchCars(keyword, category, transmission, fuelType, startDate, endDate, false);
    }

    @GetMapping("/cars/{id}")
    public Car getCar(@PathVariable Long id) {
        return carService.getCarById(id);
    }

    @GetMapping("/bookings/my")
    public List<BookingApiResponse> getMyBookings(Authentication authentication) {
        return bookingService.findBookingsForUser(authentication.getName()).stream()
                .map(BookingApiResponse::fromEntity)
                .toList();
    }

    @GetMapping("/admin/bookings")
    public List<BookingApiResponse> getAllBookingsForAdmin(
            @RequestParam(required = false) BookingStatus status,
            @RequestParam(required = false) Long carId,
            @RequestParam(required = false) String keyword) {
        return bookingService.filterBookings(status, carId, keyword).stream()
                .map(BookingApiResponse::fromEntity)
                .toList();
    }
}
