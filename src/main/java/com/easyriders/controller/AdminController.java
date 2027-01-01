package com.easyriders.controller;

import com.easyriders.dto.CarFormDto;
import com.easyriders.entity.Booking;
import com.easyriders.entity.BookingStatus;
import com.easyriders.entity.Car;
import com.easyriders.exception.BusinessException;
import com.easyriders.service.BookingService;
import com.easyriders.service.CarService;
import com.easyriders.service.UserService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.time.LocalDate;
import java.util.List;

@Controller
@RequestMapping("/admin")
public class AdminController {

    private final CarService carService;
    private final BookingService bookingService;
    private final UserService userService;

    public AdminController(CarService carService,
                           BookingService bookingService,
                           UserService userService) {
        this.carService = carService;
        this.bookingService = bookingService;
        this.userService = userService;
    }

    @GetMapping({"", "/", "/dashboard"})
    public String dashboard(Model model) {
        model.addAttribute("totalCars", carService.countTotalCars());
        model.addAttribute("availableCars", carService.countAvailableCars());
        model.addAttribute("totalBookings", bookingService.countTotalBookings());
        model.addAttribute("activeBookings", bookingService.countByStatus(BookingStatus.CONFIRMED));
        model.addAttribute("completedBookings", bookingService.countByStatus(BookingStatus.COMPLETED));
        model.addAttribute("cancelledBookings", bookingService.countByStatus(BookingStatus.CANCELLED));
        model.addAttribute("totalCustomers", userService.countCustomers());
        model.addAttribute("totalRevenue", bookingService.calculateTotalRevenue());
        model.addAttribute("recentBookings", bookingService.findRecentBookings());
        return "admin/dashboard";
    }

    @GetMapping("/bookings")
    public String listBookings(
            @RequestParam(required = false) BookingStatus status,
            @RequestParam(required = false) Long carId,
            @RequestParam(required = false) String keyword,
            Model model) {

        List<Booking> bookings = bookingService.filterBookings(status, carId, keyword);
        model.addAttribute("bookings", bookings);
        model.addAttribute("cars", carService.findAllCars());
        model.addAttribute("statuses", BookingStatus.values());
        model.addAttribute("selectedStatus", status);
        model.addAttribute("selectedCarId", carId);
        model.addAttribute("keyword", keyword);
        return "admin/bookings";
    }

    @PostMapping("/bookings/{id}/status")
    public String updateBookingStatus(@PathVariable Long id,
                                      @RequestParam BookingStatus status,
                                      RedirectAttributes redirectAttributes) {
        Booking updated = bookingService.updateBookingStatus(id, status);
        redirectAttributes.addFlashAttribute("successMessage",
                "Updated booking " + updated.getBookingReference() + " to " + status + ".");
        return "redirect:/admin/bookings";
    }

    @GetMapping("/cars")
    public String manageCars(Model model) {
        model.addAttribute("cars", carService.findAllCars());
        model.addAttribute("bookingCounts", bookingService.getBookingCountsByCar());
        return "admin/cars";
    }

    @GetMapping("/cars/new")
    public String newCarForm(Model model) {
        CarFormDto dto = new CarFormDto();
        dto.setYear(LocalDate.now().getYear());
        dto.setAvailable(true);
        model.addAttribute("carForm", dto);
        model.addAttribute("isEdit", false);
        return "admin/car-form";
    }

    @PostMapping("/cars")
    public String createCar(@Valid @ModelAttribute("carForm") CarFormDto carForm,
                            BindingResult bindingResult,
                            Model model,
                            RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("isEdit", false);
            return "admin/car-form";
        }
        try {
            Car saved = carService.createCar(carForm);
            redirectAttributes.addFlashAttribute("successMessage",
                    "Added " + saved.getDisplayName() + " to the fleet.");
            return "redirect:/admin/cars";
        } catch (BusinessException ex) {
            model.addAttribute("isEdit", false);
            model.addAttribute("errorMessage", ex.getMessage());
            return "admin/car-form";
        }
    }

    @GetMapping("/cars/{id}/edit")
    public String editCarForm(@PathVariable Long id, Model model) {
        Car car = carService.getCarById(id);
        model.addAttribute("carForm", carService.toFormDto(car));
        model.addAttribute("isEdit", true);
        return "admin/car-form";
    }

    @PostMapping("/cars/{id}")
    public String updateCar(@PathVariable Long id,
                            @Valid @ModelAttribute("carForm") CarFormDto carForm,
                            BindingResult bindingResult,
                            Model model,
                            RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            carForm.setId(id);
            model.addAttribute("isEdit", true);
            return "admin/car-form";
        }
        try {
            Car updated = carService.updateCar(id, carForm);
            redirectAttributes.addFlashAttribute("successMessage",
                    "Updated " + updated.getDisplayName() + " successfully.");
            return "redirect:/admin/cars";
        } catch (BusinessException ex) {
            carForm.setId(id);
            model.addAttribute("isEdit", true);
            model.addAttribute("errorMessage", ex.getMessage());
            return "admin/car-form";
        }
    }

    @PostMapping("/cars/{id}/toggle")
    public String toggleCarAvailability(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        Car updated = carService.toggleAvailability(id);
        String state = updated.isAvailable() ? "Available" : "Unavailable";
        redirectAttributes.addFlashAttribute("successMessage",
                updated.getDisplayName() + " is now marked as " + state + ".");
        return "redirect:/admin/cars";
    }

    @PostMapping("/cars/{id}/delete")
    public String deleteCar(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        try {
            carService.deleteCar(id);
            redirectAttributes.addFlashAttribute("successMessage", "Vehicle removed from the fleet.");
        } catch (BusinessException ex) {
            redirectAttributes.addFlashAttribute("errorMessage", ex.getMessage());
        }
        return "redirect:/admin/cars";
    }

    @GetMapping("/users")
    public String listCustomers(Model model) {
        model.addAttribute("customers", userService.findAllCustomers());
        model.addAttribute("bookingCounts", bookingService.getBookingCountsByUser());
        return "admin/users";
    }
}
