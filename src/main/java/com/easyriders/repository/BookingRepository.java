package com.easyriders.repository;

import com.easyriders.entity.Booking;
import com.easyriders.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Booking> findAllByOrderByCreatedAtDesc();

    List<Booking> findTop6ByOrderByCreatedAtDesc();

    long countByStatus(BookingStatus status);

    long countByCarId(Long carId);

    long countByUserId(Long userId);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.car.id = :carId AND b.status <> 'CANCELLED' " +
           "AND b.startDate <= :endDate AND b.endDate >= :startDate")
    long countOverlappingBookings(@Param("carId") Long carId,
                                  @Param("startDate") LocalDate startDate,
                                  @Param("endDate") LocalDate endDate);

    @Query("SELECT b FROM Booking b WHERE b.car.id = :carId AND b.status = 'CONFIRMED' " +
           "AND b.endDate >= :today ORDER BY b.startDate ASC")
    List<Booking> findUpcomingConfirmedForCar(@Param("carId") Long carId,
                                              @Param("today") LocalDate today);

    @Query("SELECT b FROM Booking b WHERE " +
           "(:status IS NULL OR b.status = :status) AND " +
           "(:carId IS NULL OR b.car.id = :carId) AND " +
           "(:keyword IS NULL OR :keyword = '' OR " +
           "  LOWER(b.bookingReference) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(b.user.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(b.user.email) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(b.car.brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(b.car.model) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(b.car.licensePlate) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "ORDER BY b.createdAt DESC")
    List<Booking> filterBookings(@Param("status") BookingStatus status,
                                 @Param("carId") Long carId,
                                 @Param("keyword") String keyword);

    @Query("SELECT COALESCE(SUM(b.totalPrice), 0) FROM Booking b WHERE b.status <> 'CANCELLED'")
    BigDecimal calculateTotalRevenue();
}
