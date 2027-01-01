package com.easyriders.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public class CarFormDto {

    private Long id;

    @NotBlank(message = "Brand is required")
    @Size(max = 60, message = "Brand name is too long")
    private String brand;

    @NotBlank(message = "Model is required")
    @Size(max = 80, message = "Model name is too long")
    private String model;

    @NotNull(message = "Year is required")
    @Min(value = 2005, message = "Year must be 2005 or newer")
    @Max(value = 2027, message = "Year cannot exceed 2027")
    private Integer year;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Transmission is required")
    private String transmission;

    @NotBlank(message = "Fuel type is required")
    private String fuelType;

    @NotNull(message = "Seats count is required")
    @Min(value = 2, message = "Must have at least 2 seats")
    @Max(value = 12, message = "Cannot exceed 12 seats")
    private Integer seats = 5;

    @NotBlank(message = "License plate is required")
    @Size(max = 30, message = "License plate is too long")
    private String licensePlate;

    @NotNull(message = "Price per day is required")
    @DecimalMin(value = "10.00", message = "Price per day must be at least 10.00")
    private BigDecimal pricePerDay;

    @NotBlank(message = "Location is required")
    private String location;

    private String imageUrl;

    private boolean available = true;

    @Size(max = 600, message = "Description must be under 600 characters")
    private String description;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getTransmission() {
        return transmission;
    }

    public void setTransmission(String transmission) {
        this.transmission = transmission;
    }

    public String getFuelType() {
        return fuelType;
    }

    public void setFuelType(String fuelType) {
        this.fuelType = fuelType;
    }

    public Integer getSeats() {
        return seats;
    }

    public void setSeats(Integer seats) {
        this.seats = seats;
    }

    public String getLicensePlate() {
        return licensePlate;
    }

    public void setLicensePlate(String licensePlate) {
        this.licensePlate = licensePlate;
    }

    public BigDecimal getPricePerDay() {
        return pricePerDay;
    }

    public void setPricePerDay(BigDecimal pricePerDay) {
        this.pricePerDay = pricePerDay;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
