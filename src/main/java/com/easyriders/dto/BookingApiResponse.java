package com.easyriders.dto;

import com.easyriders.entity.Booking;
import com.easyriders.entity.BookingStatus;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record BookingApiResponse(
        Long id,
        String bookingReference,
        String customerName,
        String customerEmail,
        String customerPhone,
        Long carId,
        String carName,
        String licensePlate,
        LocalDate startDate,
        LocalDate endDate,
        Integer totalDays,
        BigDecimal totalPrice,
        String pickupLocation,
        BookingStatus status,
        LocalDateTime createdAt
) {
    public static BookingApiResponse fromEntity(Booking booking) {
        return new BookingApiResponse(
                booking.getId(),
                booking.getBookingReference(),
                booking.getUser().getFullName(),
                booking.getUser().getEmail(),
                booking.getUser().getPhone(),
                booking.getCar().getId(),
                booking.getCar().getDisplayName(),
                booking.getCar().getLicensePlate(),
                booking.getStartDate(),
                booking.getEndDate(),
                booking.getTotalDays(),
                booking.getTotalPrice(),
                booking.getPickupLocation(),
                booking.getStatus(),
                booking.getCreatedAt()
        );
    }
}
