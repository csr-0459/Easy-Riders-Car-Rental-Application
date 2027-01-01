package com.easyriders.controller;

import com.easyriders.dto.BookingRequestDto;
import com.easyriders.entity.Booking;
import com.easyriders.entity.Car;
import com.easyriders.exception.BusinessException;
import com.easyriders.service.BookingService;
import com.easyriders.service.CarService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.time.LocalDate;

@Controller
public class BookingController {

    private final BookingService bookingService;
    private final CarService carService;

    public BookingController(BookingService bookingService, CarService carService) {
        this.bookingService = bookingService;
        this.carService = carService;
    }

    @PostMapping("/cars/{id}/book")
    public String bookCar(@PathVariable Long id,
                          @Valid @ModelAttribute("bookingRequest") BookingRequestDto bookingRequest,
                          BindingResult bindingResult,
                          Authentication authentication,
                          Model model,
                          RedirectAttributes redirectAttributes) {

        Car car = carService.getCarById(id);

        if (bindingResult.hasErrors()) {
            model.addAttribute("car", car);
            model.addAttribute("upcomingBookings", bookingService.findUpcomingBookingsForCar(id));
            model.addAttribute("today", LocalDate.now());
            return "cars/detail";
        }

        try {
            Booking booking = bookingService.createBooking(id, authentication.getName(), bookingRequest);
            redirectAttributes.addFlashAttribute("successMessage",
                    "Booking confirmed! Reference: " + booking.getBookingReference() +
                    " for " + car.getDisplayName() + ".");
            return "redirect:/my-bookings";
        } catch (BusinessException ex) {
            model.addAttribute("car", car);
            model.addAttribute("upcomingBookings", bookingService.findUpcomingBookingsForCar(id));
            model.addAttribute("today", LocalDate.now());
            model.addAttribute("errorMessage", ex.getMessage());
            return "cars/detail";
        }
    }

    @GetMapping("/my-bookings")
    public String myBookings(Authentication authentication, Model model) {
        model.addAttribute("bookings", bookingService.findBookingsForUser(authentication.getName()));
        return "bookings/my-bookings";
    }

    @PostMapping("/bookings/{id}/cancel")
    public String cancelBooking(@PathVariable Long id,
                                Authentication authentication,
                                RedirectAttributes redirectAttributes) {
        try {
            Booking cancelled = bookingService.cancelUserBooking(id, authentication.getName());
            redirectAttributes.addFlashAttribute("successMessage",
                    "Booking " + cancelled.getBookingReference() + " has been cancelled.");
        } catch (BusinessException ex) {
            redirectAttributes.addFlashAttribute("errorMessage", ex.getMessage());
        }
        return "redirect:/my-bookings";
    }
}
