package com.easyriders.controller;

import com.easyriders.dto.BookingRequestDto;
import com.easyriders.entity.Car;
import com.easyriders.service.BookingService;
import com.easyriders.service.CarService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import java.time.LocalDate;
import java.util.List;

@Controller
public class HomeController {

    private final CarService carService;
    private final BookingService bookingService;

    public HomeController(CarService carService, BookingService bookingService) {
        this.carService = carService;
        this.bookingService = bookingService;
    }

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("featuredCars", carService.findFeaturedCars());
        model.addAttribute("totalCars", carService.countTotalCars());
        model.addAttribute("availableCars", carService.countAvailableCars());
        model.addAttribute("categories", carService.getAllCategories());
        return "index";
    }

    @GetMapping("/cars")
    public String browseCars(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String transmission,
            @RequestParam(required = false) String fuelType,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            Model model) {

        List<Car> cars = carService.searchCars(keyword, category, transmission, fuelType, startDate, endDate, false);
        model.addAttribute("cars", cars);
        model.addAttribute("categories", carService.getAllCategories());
        model.addAttribute("keyword", keyword);
        model.addAttribute("category", category);
        model.addAttribute("transmission", transmission);
        model.addAttribute("fuelType", fuelType);
        model.addAttribute("startDate", startDate);
        model.addAttribute("endDate", endDate);
        return "cars/list";
    }

    @GetMapping("/cars/{id}")
    public String carDetails(@PathVariable Long id, Model model) {
        Car car = carService.getCarById(id);
        BookingRequestDto bookingRequest = new BookingRequestDto();
        bookingRequest.setStartDate(LocalDate.now().plusDays(1));
        bookingRequest.setEndDate(LocalDate.now().plusDays(3));
        bookingRequest.setPickupLocation(car.getLocation());

        model.addAttribute("car", car);
        model.addAttribute("upcomingBookings", bookingService.findUpcomingBookingsForCar(id));
        model.addAttribute("bookingRequest", bookingRequest);
        model.addAttribute("today", LocalDate.now());
        return "cars/detail";
    }

    @GetMapping("/error/403")
    public String accessDenied(Model model) {
        model.addAttribute("status", 403);
        model.addAttribute("error", "Access Denied");
        model.addAttribute("message", "You do not have permission to access this page. Please sign in with an Admin account.");
        return "error";
    }
}
