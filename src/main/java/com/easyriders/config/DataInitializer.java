package com.easyriders.config;

import com.easyriders.entity.Booking;
import com.easyriders.entity.BookingStatus;
import com.easyriders.entity.Car;
import com.easyriders.entity.Role;
import com.easyriders.entity.User;
import com.easyriders.repository.BookingRepository;
import com.easyriders.repository.CarRepository;
import com.easyriders.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final CarRepository carRepository;
    private final BookingRepository bookingRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${easyriders.seed.enabled:true}")
    private boolean seedEnabled;

    @Value("${easyriders.admin.email:admin@easyriders.com}")
    private String adminEmail;

    @Value("${easyriders.admin.password:admin123}")
    private String adminPassword;

    @Value("${easyriders.admin.name:Easy Riders Admin}")
    private String adminName;

    public DataInitializer(UserRepository userRepository,
                           CarRepository carRepository,
                           BookingRepository bookingRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.carRepository = carRepository;
        this.bookingRepository = bookingRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!seedEnabled) {
            return;
        }

        seedAdmin();
        List<User> demoUsers = seedDemoCustomers();
        List<Car> cars = seedCars();
        seedSampleBookings(demoUsers, cars);
    }

    private void seedAdmin() {
        if (!userRepository.existsByEmailIgnoreCase(adminEmail)) {
            User admin = new User(
                    adminName,
                    adminEmail,
                    passwordEncoder.encode(adminPassword),
                    "+1-800-555-0199",
                    "ADMIN-MASTER-01",
                    Role.ADMIN
            );
            userRepository.save(admin);
            log.info("Seeded default Easy Riders admin account: {}", adminEmail);
        }
    }

    private List<User> seedDemoCustomers() {
        User rahul = userRepository.findByEmailIgnoreCase("rahul@easyriders.com")
                .orElseGet(() -> userRepository.save(new User(
                        "Rahul Sharma",
                        "rahul@easyriders.com",
                        passwordEncoder.encode("user123"),
                        "+91 98765 43210",
                        "DL-0420230019283",
                        Role.USER
                )));

        User ananya = userRepository.findByEmailIgnoreCase("ananya@easyriders.com")
                .orElseGet(() -> userRepository.save(new User(
                        "Ananya Verma",
                        "ananya@easyriders.com",
                        passwordEncoder.encode("user123"),
                        "+91 98111 22334",
                        "MH-1220240087123",
                        Role.USER
                )));

        return List.of(rahul, ananya);
    }

    private List<Car> seedCars() {
        if (carRepository.count() > 0) {
            return carRepository.findAll();
        }

        List<Car> fleet = List.of(
                new Car("Toyota", "Fortuner Legender", 2024, "SUV", "Automatic", "Diesel", 7,
                        "ER-SUV-1001", new BigDecimal("115.00"), "Downtown Hub",
                        "/images/cars/suv.svg", true,
                        "Spacious 7-seater SUV with panoramic visibility, adaptive cruise control, and generous luggage capacity for family road trips."),
                new Car("Honda", "Civic Touring", 2024, "Sedan", "Automatic", "Petrol", 5,
                        "ER-SED-2042", new BigDecimal("68.00"), "Airport Terminal 1",
                        "/images/cars/sedan.svg", true,
                        "Smooth, fuel-efficient executive sedan featuring leather seats, Apple CarPlay, and advanced driver assistance."),
                new Car("Tesla", "Model 3 Long Range", 2025, "Electric", "Automatic", "Electric", 5,
                        "ER-ELC-3088", new BigDecimal("105.00"), "Tech Park Station",
                        "/images/cars/electric.svg", true,
                        "Zero-emission electric ride with instant acceleration, autopilot highway assist, and fast-charging support."),
                new Car("BMW", "5 Series 530i", 2024, "Luxury", "Automatic", "Petrol", 5,
                        "ER-LUX-4015", new BigDecimal("165.00"), "Downtown Hub",
                        "/images/cars/luxury.svg", true,
                        "Premium business-class comfort with Harman Kardon audio, ambient cabin lighting, and dynamic sport handling."),
                new Car("Volkswagen", "Polo GT", 2023, "Hatchback", "Manual", "Petrol", 5,
                        "ER-HAT-5021", new BigDecimal("42.00"), "Central Railway Station",
                        "/images/cars/hatchback.svg", true,
                        "Nimble city hatchback ideal for daily commutes, easy parking, and zippy highway weekend getaways."),
                new Car("Ford", "Mustang Convertible", 2024, "Convertible", "Automatic", "Petrol", 4,
                        "ER-CNV-6090", new BigDecimal("149.00"), "Coastal Marina",
                        "/images/cars/convertible.svg", true,
                        "Head-turning open-top cruiser built for scenic coastal drives and unforgettable weekend escapes."),
                new Car("Hyundai", "Creta SX", 2024, "SUV", "Automatic", "Petrol", 5,
                        "ER-SUV-7034", new BigDecimal("74.00"), "Airport Terminal 1",
                        "/images/cars/suv.svg", true,
                        "Modern compact SUV with ventilated seats, sunroof, and smart connected-car features."),
                new Car("Audi", "A4 Premium Plus", 2023, "Luxury", "Automatic", "Petrol", 5,
                        "ER-LUX-8077", new BigDecimal("142.00"), "Tech Park Station",
                        "/images/cars/luxury.svg", true,
                        "Refined luxury sedan delivering whisper-quiet cruising, virtual cockpit display, and quattro confidence.")
        );

        List<Car> saved = carRepository.saveAll(fleet);
        log.info("Seeded {} vehicles into Easy Riders fleet", saved.size());
        return saved;
    }

    private void seedSampleBookings(List<User> demoUsers, List<Car> cars) {
        if (bookingRepository.count() > 0 || demoUsers.size() < 2 || cars.size() < 4) {
            return;
        }

        LocalDate today = LocalDate.now();
        saveSeedBooking("ER-DEMO1001", demoUsers.get(0), cars.get(1),
                today.plusDays(2), today.plusDays(4), "Airport Terminal 1",
                "Need child seat if available.", BookingStatus.CONFIRMED);

        saveSeedBooking("ER-DEMO1002", demoUsers.get(1), cars.get(2),
                today.plusDays(5), today.plusDays(7), "Tech Park Station",
                "Business conference trip.", BookingStatus.CONFIRMED);

        saveSeedBooking("ER-DEMO1003", demoUsers.get(0), cars.get(0),
                today.minusDays(8), today.minusDays(5), "Downtown Hub",
                "Family weekend drive.", BookingStatus.COMPLETED);

        log.info("Seeded 3 sample bookings so admin dashboard is immediately populated");
    }

    private void saveSeedBooking(String reference, User user, Car car, LocalDate start, LocalDate end,
                                 String pickupLocation, String notes, BookingStatus status) {
        int days = Math.toIntExact(ChronoUnit.DAYS.between(start, end) + 1);
        BigDecimal total = car.getPricePerDay().multiply(BigDecimal.valueOf(days));

        Booking booking = new Booking();
        booking.setBookingReference(reference);
        booking.setUser(user);
        booking.setCar(car);
        booking.setStartDate(start);
        booking.setEndDate(end);
        booking.setTotalDays(days);
        booking.setTotalPrice(total);
        booking.setPickupLocation(pickupLocation);
        booking.setNotes(notes);
        booking.setStatus(status);
        bookingRepository.save(booking);
    }
}
