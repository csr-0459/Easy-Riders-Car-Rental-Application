package com.easyriders.service;

import com.easyriders.dto.CarFormDto;
import com.easyriders.entity.Car;
import com.easyriders.exception.BusinessException;
import com.easyriders.exception.ResourceNotFoundException;
import com.easyriders.repository.BookingRepository;
import com.easyriders.repository.CarRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
public class CarService {

    private final CarRepository carRepository;
    private final BookingRepository bookingRepository;

    public CarService(CarRepository carRepository, BookingRepository bookingRepository) {
        this.carRepository = carRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional(readOnly = true)
    public List<Car> findAllCars() {
        return carRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Car> findFeaturedCars() {
        return carRepository.findTop6ByAvailableTrueOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public List<Car> searchCars(String keyword, String category, String transmission,
                                String fuelType, LocalDate startDate, LocalDate endDate,
                                boolean availableOnly) {
        List<Car> matches = carRepository.searchCars(
                normalize(keyword),
                normalize(category),
                normalize(transmission),
                normalize(fuelType),
                availableOnly
        );

        if (startDate != null && endDate != null && !endDate.isBefore(startDate)) {
            return matches.stream()
                    .filter(car -> bookingRepository.countOverlappingBookings(car.getId(), startDate, endDate) == 0)
                    .toList();
        }
        return matches;
    }

    @Transactional(readOnly = true)
    public Car getCarById(Long id) {
        return carRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Car not found with ID: " + id));
    }

    @Transactional(readOnly = true)
    public List<String> getAllCategories() {
        return carRepository.findDistinctCategories();
    }

    @Transactional(readOnly = true)
    public long countTotalCars() {
        return carRepository.count();
    }

    @Transactional(readOnly = true)
    public long countAvailableCars() {
        return carRepository.countByAvailableTrue();
    }

    @Transactional
    public Car createCar(CarFormDto dto) {
        String plate = dto.getLicensePlate().trim().toUpperCase();
        if (carRepository.existsByLicensePlateIgnoreCase(plate)) {
            throw new BusinessException("A car with license plate " + plate + " already exists.");
        }

        Car car = new Car();
        applyDtoToEntity(dto, car);
        car.setLicensePlate(plate);
        return carRepository.save(car);
    }

    @Transactional
    public Car updateCar(Long id, CarFormDto dto) {
        Car car = getCarById(id);
        String plate = dto.getLicensePlate().trim().toUpperCase();
        if (carRepository.existsByLicensePlateIgnoreCaseAndIdNot(plate, id)) {
            throw new BusinessException("Another car already uses license plate " + plate + ".");
        }

        applyDtoToEntity(dto, car);
        car.setLicensePlate(plate);
        return carRepository.save(car);
    }

    @Transactional
    public Car toggleAvailability(Long id) {
        Car car = getCarById(id);
        car.setAvailable(!car.isAvailable());
        return carRepository.save(car);
    }

    @Transactional
    public void deleteCar(Long id) {
        Car car = getCarById(id);
        if (bookingRepository.countByCarId(id) > 0) {
            throw new BusinessException(
                    "Cannot delete " + car.getDisplayName() + " because it has existing booking history. " +
                    "Mark it as Unavailable instead.");
        }
        carRepository.delete(car);
    }

    public CarFormDto toFormDto(Car car) {
        CarFormDto dto = new CarFormDto();
        dto.setId(car.getId());
        dto.setBrand(car.getBrand());
        dto.setModel(car.getModel());
        dto.setYear(car.getYear());
        dto.setCategory(car.getCategory());
        dto.setTransmission(car.getTransmission());
        dto.setFuelType(car.getFuelType());
        dto.setSeats(car.getSeats());
        dto.setLicensePlate(car.getLicensePlate());
        dto.setPricePerDay(car.getPricePerDay());
        dto.setLocation(car.getLocation());
        dto.setImageUrl(car.getImageUrl());
        dto.setAvailable(car.isAvailable());
        dto.setDescription(car.getDescription());
        return dto;
    }

    private void applyDtoToEntity(CarFormDto dto, Car car) {
        car.setBrand(dto.getBrand().trim());
        car.setModel(dto.getModel().trim());
        car.setYear(dto.getYear());
        car.setCategory(dto.getCategory().trim());
        car.setTransmission(dto.getTransmission().trim());
        car.setFuelType(dto.getFuelType().trim());
        car.setSeats(dto.getSeats());
        car.setPricePerDay(dto.getPricePerDay());
        car.setLocation(dto.getLocation().trim());
        car.setAvailable(dto.isAvailable());
        car.setDescription(dto.getDescription() != null ? dto.getDescription().trim() : null);
        car.setImageUrl(resolveImageUrl(dto.getImageUrl(), dto.getCategory()));
    }

    private String resolveImageUrl(String providedUrl, String category) {
        if (providedUrl != null && !providedUrl.isBlank()) {
            return providedUrl.trim();
        }
        String key = category == null ? "sedan" : category.trim().toLowerCase();
        return switch (key) {
            case "suv" -> "/images/cars/suv.svg";
            case "electric" -> "/images/cars/electric.svg";
            case "luxury" -> "/images/cars/luxury.svg";
            case "hatchback" -> "/images/cars/hatchback.svg";
            case "convertible" -> "/images/cars/convertible.svg";
            default -> "/images/cars/sedan.svg";
        };
    }

    private String normalize(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}
