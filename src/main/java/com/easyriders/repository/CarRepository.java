package com.easyriders.repository;

import com.easyriders.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {

    boolean existsByLicensePlateIgnoreCase(String licensePlate);

    boolean existsByLicensePlateIgnoreCaseAndIdNot(String licensePlate, Long id);

    List<Car> findByAvailableTrueOrderByPricePerDayAsc();

    List<Car> findTop6ByAvailableTrueOrderByCreatedAtDesc();

    long countByAvailableTrue();

    @Query("SELECT DISTINCT c.category FROM Car c ORDER BY c.category")
    List<String> findDistinctCategories();

    @Query("SELECT c FROM Car c WHERE " +
           "(:availableOnly = false OR c.available = true) AND " +
           "(:category IS NULL OR :category = '' OR LOWER(c.category) = LOWER(:category)) AND " +
           "(:transmission IS NULL OR :transmission = '' OR LOWER(c.transmission) = LOWER(:transmission)) AND " +
           "(:fuelType IS NULL OR :fuelType = '' OR LOWER(c.fuelType) = LOWER(:fuelType)) AND " +
           "(:keyword IS NULL OR :keyword = '' OR " +
           "  LOWER(c.brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(c.model) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(c.location) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "  LOWER(c.category) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "ORDER BY c.available DESC, c.pricePerDay ASC")
    List<Car> searchCars(@Param("keyword") String keyword,
                         @Param("category") String category,
                         @Param("transmission") String transmission,
                         @Param("fuelType") String fuelType,
                         @Param("availableOnly") boolean availableOnly);
}
