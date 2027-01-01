package com.easyriders.service;

import com.easyriders.dto.BookingRequestDto;
import com.easyriders.entity.Booking;
import com.easyriders.entity.BookingStatus;
import com.easyriders.entity.Car;
import com.easyriders.entity.User;
import com.easyriders.exception.BusinessException;
import com.easyriders.exception.ResourceNotFoundException;
import com.easyriders.repository.BookingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarService carService;
    private final UserService userService;

    public BookingService(BookingRepository bookingRepository,
                          CarService carService,
                          UserService userService) {
        this.bookingRepository = bookingRepository;
        this.carService = carService;
        this.userService = userService;
    }

    @Transactional
    public Booking createBooking(Long carId, String userEmail, BookingRequestDto request) {
        Car car = carService.getCarById(carId);
        User user = userService.findByEmail(userEmail);

        if (!car.isAvailable()) {
            throw new BusinessException("This car is currently unavailable for booking.");
        }

        LocalDate today = LocalDate.now();
        if (request.getStartDate().isBefore(today)) {
            throw new BusinessException("Pickup date cannot be in the past.");
        }
        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new BusinessException("Return date must be on or after the pickup date.");
        }

        long overlaps = bookingRepository.countOverlappingBookings(
                carId, request.getStartDate(), request.getEndDate());
        if (overlaps > 0) {
            throw new BusinessException(
                    "Sorry, " + car.getDisplayName() + " is already booked during those dates. " +
                    "Please choose different dates.");
        }

        // Inclusive day count (same-day pickup & return counts as 1 day)
        int totalDays = Math.toIntExact(ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate()) + 1);
        BigDecimal totalPrice = car.getPricePerDay().multiply(BigDecimal.valueOf(totalDays));

        Booking booking = new Booking();
        booking.setBookingReference(generateReference());
        booking.setUser(user);
        booking.setCar(car);
        booking.setStartDate(request.getStartDate());
        booking.setEndDate(request.getEndDate());
        booking.setTotalDays(totalDays);
        booking.setTotalPrice(totalPrice);
        booking.setPickupLocation(request.getPickupLocation().trim());
        booking.setNotes(request.getNotes() != null ? request.getNotes().trim() : null);
        booking.setStatus(BookingStatus.CONFIRMED);

        return bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public List<Booking> findBookingsForUser(String userEmail) {
        User user = userService.findByEmail(userEmail);
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    @Transactional(readOnly = true)
    public List<Booking> findAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public List<Booking> findRecentBookings() {
        return bookingRepository.findTop6ByOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public List<Booking> findUpcomingBookingsForCar(Long carId) {
        return bookingRepository.findUpcomingConfirmedForCar(carId, LocalDate.now());
    }

    @Transactional(readOnly = true)
    public List<Booking> filterBookings(BookingStatus status, Long carId, String keyword) {
        String cleanKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        return bookingRepository.filterBookings(status, carId, cleanKeyword);
    }

    @Transactional(readOnly = true)
    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
    }

    @Transactional
    public Booking cancelUserBooking(Long bookingId, String userEmail) {
        Booking booking = getBookingById(bookingId);
        if (!booking.getUser().getEmail().equalsIgnoreCase(userEmail)) {
            throw new BusinessException("You are not authorized to cancel this booking.");
        }
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BusinessException("This booking is already cancelled.");
        }
        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new BusinessException("Completed bookings cannot be cancelled.");
        }
        booking.setStatus(BookingStatus.CANCELLED);
        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking updateBookingStatus(Long bookingId, BookingStatus newStatus) {
        Booking booking = getBookingById(bookingId);
        booking.setStatus(newStatus);
        return bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public long countTotalBookings() {
        return bookingRepository.count();
    }

    @Transactional(readOnly = true)
    public long countByStatus(BookingStatus status) {
        return bookingRepository.countByStatus(status);
    }

    @Transactional(readOnly = true)
    public BigDecimal calculateTotalRevenue() {
        BigDecimal revenue = bookingRepository.calculateTotalRevenue();
        return revenue != null ? revenue : BigDecimal.ZERO;
    }

    @Transactional(readOnly = true)
    public Map<Long, Long> getBookingCountsByCar() {
        Map<Long, Long> counts = new HashMap<>();
        for (Booking booking : bookingRepository.findAll()) {
            counts.merge(booking.getCar().getId(), 1L, Long::sum);
        }
        return counts;
    }

    @Transactional(readOnly = true)
    public Map<Long, Long> getBookingCountsByUser() {
        Map<Long, Long> counts = new HashMap<>();
        for (Booking booking : bookingRepository.findAll()) {
            counts.merge(booking.getUser().getId(), 1L, Long::sum);
        }
        return counts;
    }

    private String generateReference() {
        return "ER-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
