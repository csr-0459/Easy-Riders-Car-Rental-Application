/* ============================================================
   Easy Riders Car Rental - Interactive GitHub Pages Preview
   Mirrors the Spring Boot + JPA + Spring Security application
   using localStorage for zero-backend browser demonstrations.
   ============================================================ */
(function () {
    "use strict";

    const STORE_KEY = "easy_riders_demo_state_v1";
    const SESSION_KEY = "easy_riders_demo_session_v1";

    function addDaysISO(offset) {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() + offset);
        return d.toISOString().slice(0, 10);
    }

    function todayISO() {
        return addDaysISO(0);
    }

    function inclusiveDays(start, end) {
        const s = new Date(start + "T00:00:00");
        const e = new Date(end + "T00:00:00");
        return Math.round((e - s) / 86400000) + 1;
    }

    function money(n) {
        return "$" + Number(n || 0).toFixed(2);
    }

    function escapeHtml(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function categoryImage(cat) {
        const key = String(cat || "sedan").toLowerCase();
        const allowed = ["suv", "sedan", "electric", "luxury", "hatchback", "convertible"];
        return "images/cars/" + (allowed.includes(key) ? key : "sedan") + ".svg";
    }

    function defaultState() {
        const cars = [
            {
                id: 1, brand: "Toyota", model: "Fortuner Legender", year: 2024, category: "SUV",
                transmission: "Automatic", fuelType: "Diesel", seats: 7, licensePlate: "ER-SUV-1001",
                pricePerDay: 115, location: "Downtown Hub", imageUrl: "images/cars/suv.svg", available: true,
                description: "Spacious 7-seater SUV with panoramic visibility, adaptive cruise control, and generous luggage capacity for family road trips."
            },
            {
                id: 2, brand: "Honda", model: "Civic Touring", year: 2024, category: "Sedan",
                transmission: "Automatic", fuelType: "Petrol", seats: 5, licensePlate: "ER-SED-2042",
                pricePerDay: 68, location: "Airport Terminal 1", imageUrl: "images/cars/sedan.svg", available: true,
                description: "Smooth, fuel-efficient executive sedan featuring leather seats, Apple CarPlay, and advanced driver assistance."
            },
            {
                id: 3, brand: "Tesla", model: "Model 3 Long Range", year: 2025, category: "Electric",
                transmission: "Automatic", fuelType: "Electric", seats: 5, licensePlate: "ER-ELC-3088",
                pricePerDay: 105, location: "Tech Park Station", imageUrl: "images/cars/electric.svg", available: true,
                description: "Zero-emission electric ride with instant acceleration, autopilot highway assist, and fast-charging support."
            },
            {
                id: 4, brand: "BMW", model: "5 Series 530i", year: 2024, category: "Luxury",
                transmission: "Automatic", fuelType: "Petrol", seats: 5, licensePlate: "ER-LUX-4015",
                pricePerDay: 165, location: "Downtown Hub", imageUrl: "images/cars/luxury.svg", available: true,
                description: "Premium business-class comfort with Harman Kardon audio, ambient cabin lighting, and dynamic sport handling."
            },
            {
                id: 5, brand: "Volkswagen", model: "Polo GT", year: 2023, category: "Hatchback",
                transmission: "Manual", fuelType: "Petrol", seats: 5, licensePlate: "ER-HAT-5021",
                pricePerDay: 42, location: "Central Railway Station", imageUrl: "images/cars/hatchback.svg", available: true,
                description: "Nimble city hatchback ideal for daily commutes, easy parking, and zippy highway weekend getaways."
            },
            {
                id: 6, brand: "Ford", model: "Mustang Convertible", year: 2024, category: "Convertible",
                transmission: "Automatic", fuelType: "Petrol", seats: 4, licensePlate: "ER-CNV-6090",
                pricePerDay: 149, location: "Coastal Marina", imageUrl: "images/cars/convertible.svg", available: true,
                description: "Head-turning open-top cruiser built for scenic coastal drives and unforgettable weekend escapes."
            },
            {
                id: 7, brand: "Hyundai", model: "Creta SX", year: 2024, category: "SUV",
                transmission: "Automatic", fuelType: "Petrol", seats: 5, licensePlate: "ER-SUV-7034",
                pricePerDay: 74, location: "Airport Terminal 1", imageUrl: "images/cars/suv.svg", available: true,
                description: "Modern compact SUV with ventilated seats, sunroof, and smart connected-car features."
            },
            {
                id: 8, brand: "Audi", model: "A4 Premium Plus", year: 2023, category: "Luxury",
                transmission: "Automatic", fuelType: "Petrol", seats: 5, licensePlate: "ER-LUX-8077",
                pricePerDay: 142, location: "Tech Park Station", imageUrl: "images/cars/luxury.svg", available: true,
                description: "Refined luxury sedan delivering whisper-quiet cruising, virtual cockpit display, and quattro confidence."
            }
        ];

        const users = [
            { id: 1, fullName: "Easy Riders Admin", email: "admin@easyriders.com", password: "admin123", phone: "+1-800-555-0199", licenseNumber: "ADMIN-MASTER-01", role: "ADMIN", createdAt: addDaysISO(-30) },
            { id: 2, fullName: "Rahul Sharma", email: "rahul@easyriders.com", password: "user123", phone: "+91 98765 43210", licenseNumber: "DL-0420230019283", role: "USER", createdAt: addDaysISO(-14) },
            { id: 3, fullName: "Ananya Verma", email: "ananya@easyriders.com", password: "user123", phone: "+91 98111 22334", licenseNumber: "MH-1220240087123", role: "USER", createdAt: addDaysISO(-10) }
        ];

        const bookings = [
            { id: 1, reference: "ER-DEMO1001", userId: 2, carId: 2, startDate: addDaysISO(2), endDate: addDaysISO(4), totalDays: 3, totalPrice: 204, pickupLocation: "Airport Terminal 1", notes: "Need child seat if available.", status: "CONFIRMED", createdAt: addDaysISO(-1) },
            { id: 2, reference: "ER-DEMO1002", userId: 3, carId: 3, startDate: addDaysISO(5), endDate: addDaysISO(7), totalDays: 3, totalPrice: 315, pickupLocation: "Tech Park Station", notes: "Business conference trip.", status: "CONFIRMED", createdAt: addDaysISO(-2) },
            { id: 3, reference: "ER-DEMO1003", userId: 2, carId: 1, startDate: addDaysISO(-8), endDate: addDaysISO(-5), totalDays: 4, totalPrice: 460, pickupLocation: "Downtown Hub", notes: "Family weekend drive.", status: "COMPLETED", createdAt: addDaysISO(-9) }
        ];

        return { nextUserId: 4, nextCarId: 9, nextBookingId: 4, users, cars, bookings };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORE_KEY);
            if (!raw) return defaultState();
            return JSON.parse(raw);
        } catch (e) {
            return defaultState();
        }
    }

    function saveState() {
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
    }

    function loadSession() {
        try {
            return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
        } catch (e) {
            return null;
        }
    }

    function saveSession(user) {
        if (!user) localStorage.removeItem(SESSION_KEY);
        else localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id, email: user.email, role: user.role, fullName: user.fullName }));
    }

    let state = loadState();
    let flash = null;
    let filters = { keyword: "", category: "", transmission: "", fuelType: "", startDate: "", endDate: "" };
    let adminFilters = { keyword: "", carId: "", status: "" };

    function currentUser() {
        const s = loadSession();
        if (!s) return null;
        return state.users.find(u => u.id === s.id) || null;
    }

    function setFlash(type, message) {
        flash = { type, message };
    }

    function renderFlash() {
        if (!flash) return "";
        const html = `<div class="container alerts-wrapper"><div class="alert alert-${flash.type}"><span>${escapeHtml(flash.message)}</span><button type="button" class="btn btn-sm btn-outline" id="closeFlashBtn">×</button></div></div>`;
        flash = null;
        return html;
    }

    function hasOverlap(carId, start, end) {
        return state.bookings.some(b =>
            b.carId === carId &&
            b.status !== "CANCELLED" &&
            b.startDate <= end &&
            b.endDate >= start
        );
    }

    function badgeForStatus(status) {
        if (status === "CONFIRMED") return "badge-confirmed";
        if (status === "COMPLETED") return "badge-completed";
        return "badge-cancelled";
    }

    function carDisplayName(car) {
        return `${car.brand} ${car.model} (${car.year})`;
    }

    function getCategories() {
        return [...new Set(state.cars.map(c => c.category))].sort();
    }

    function renderNavbar(activeRoute) {
        const user = currentUser();
        const nav = document.getElementById("navLinks");
        const link = (route, label) => `<a href="#${route}" class="nav-link ${activeRoute === route ? "active" : ""}" data-nav="${route}">${label}</a>`;

        let html = link("home", "Home") + link("cars", "Browse Cars");

        if (!user) {
            html += link("login", "Login") + link("admin-login", "Admin") +
                `<a href="#register" class="btn btn-primary btn-sm" data-nav="register">Sign Up</a>`;
        } else if (user.role === "ADMIN") {
            html += link("admin-dashboard", "Dashboard") +
                link("admin-bookings", "All Bookings") +
                link("admin-cars", "Manage Cars") +
                link("admin-users", "Customers") +
                `<span class="nav-user">Hi, <strong>${escapeHtml(user.fullName)}</strong></span>` +
                `<button type="button" class="btn btn-outline-light btn-sm" id="logoutBtn">Logout</button>`;
        } else {
            html += link("my-bookings", "My Bookings") +
                `<span class="nav-user">Hi, <strong>${escapeHtml(user.fullName)}</strong></span>` +
                `<button type="button" class="btn btn-outline-light btn-sm" id="logoutBtn">Logout</button>`;
        }
        nav.innerHTML = html;

        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => {
                saveSession(null);
                setFlash("info", "You have been signed out safely.");
                navigate("home");
            });
        }
    }

    function carCardHtml(car, ctaLabel) {
        return `
        <article class="car-card">
            <div class="car-image-wrap">
                <img src="${escapeHtml(car.imageUrl)}" alt="${escapeHtml(carDisplayName(car))}"/>
                <span class="car-badge-top badge ${car.available ? "badge-available" : "badge-unavailable"}">${car.available ? "Available" : "Unavailable"}</span>
            </div>
            <div class="car-body">
                <span class="car-category">${escapeHtml(car.category)}</span>
                <h3 class="car-title">${escapeHtml(car.brand + " " + car.model)}</h3>
                <p class="cell-secondary">${car.year} · ${escapeHtml(car.location)} · ${escapeHtml(car.licensePlate)}</p>
                <div class="car-meta">
                    <span class="spec-chip">${escapeHtml(car.transmission)}</span>
                    <span class="spec-chip">${escapeHtml(car.fuelType)}</span>
                    <span class="spec-chip">${car.seats} Seats</span>
                </div>
                <div class="car-footer">
                    <div class="price-tag"><strong>${money(car.pricePerDay)}</strong><span> / day</span></div>
                    <button type="button" class="btn btn-primary btn-sm" data-open-car="${car.id}">${car.available ? (ctaLabel || "View & Book") : "View Details"}</button>
                </div>
            </div>
        </article>`;
    }

    function renderHome() {
        const availableCount = state.cars.filter(c => c.available).length;
        const featured = state.cars.filter(c => c.available).slice(0, 6);
        const catOpts = getCategories().map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");

        return `
        ${renderFlash()}
        <section class="hero">
            <div class="container hero-grid">
                <div>
                    <span class="hero-pill">Premium Self-Drive Rentals</span>
                    <h1>Hit the Road Fast with <span>Easy Riders</span></h1>
                    <p>Choose from SUVs, executive sedans, electric rides, and weekend convertibles. Transparent daily pricing, instant booking confirmation, and conflict-free date reservations.</p>
                    <div class="hero-actions">
                        <a href="#cars" class="btn btn-primary btn-lg" data-nav="cars">Explore Available Cars</a>
                        <a href="#register" class="btn btn-outline-light btn-lg" data-nav="register">Create Free Account</a>
                    </div>
                    <div class="hero-stats">
                        <div class="hero-stat"><strong>${state.cars.length}</strong><span>Total Vehicles</span></div>
                        <div class="hero-stat"><strong>${availableCount}</strong><span>Ready to Drive</span></div>
                        <div class="hero-stat"><strong>24/7</strong><span>Easy Support</span></div>
                    </div>
                </div>
                <div class="hero-search-card">
                    <h3>Find Your Next Ride</h3>
                    <p class="sub">Filter by dates, city hub, or vehicle category.</p>
                    <form id="heroSearchForm">
                        <div class="form-group">
                            <label class="form-label" for="heroKeyword">Brand, Model or Hub</label>
                            <input id="heroKeyword" name="keyword" class="form-control" placeholder="e.g. Tesla, SUV, Airport"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="heroCategory">Category</label>
                            <select id="heroCategory" name="category" class="form-control">
                                <option value="">All Categories</option>
                                ${catOpts}
                            </select>
                        </div>
                        <div class="form-grid">
                            <div class="form-group">
                                <label class="form-label" for="heroStart">Pickup Date</label>
                                <input id="heroStart" type="date" name="startDate" class="form-control"/>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="heroEnd">Return Date</label>
                                <input id="heroEnd" type="date" name="endDate" class="form-control"/>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-dark btn-block">Search Available Cars</button>
                    </form>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="section-header">
                    <div><h2>Featured Fleet</h2><p>Hand-picked vehicles ready for immediate booking.</p></div>
                    <a href="#cars" class="btn btn-outline" data-nav="cars">View All Cars →</a>
                </div>
                <div class="car-grid">${featured.map(c => carCardHtml(c, "View & Book")).join("")}</div>
            </div>
        </section>

        <section class="section" style="padding-top:10px;">
            <div class="container">
                <div class="section-header">
                    <div><h2>How Easy Riders Works</h2><p>Reserve a car in three simple steps.</p></div>
                </div>
                <div class="steps-grid">
                    <div class="step-card"><div class="step-num">1</div><h3>Register Your Account</h3><p>Create your customer profile with your driving license and contact details in under a minute.</p></div>
                    <div class="step-card"><div class="step-num">2</div><h3>Pick a Car &amp; Dates</h3><p>Browse real-time availability, compare specs, and get instant price estimates for your trip dates.</p></div>
                    <div class="step-card"><div class="step-num">3</div><h3>Confirm &amp; Hit the Road</h3><p>Receive an instant booking reference, track your reservations, or manage trips from My Bookings.</p></div>
                </div>
            </div>
        </section>`;
    }

    function filteredCars() {
        return state.cars.filter(car => {
            if (filters.category && car.category !== filters.category) return false;
            if (filters.transmission && car.transmission !== filters.transmission) return false;
            if (filters.fuelType && car.fuelType !== filters.fuelType) return false;
            if (filters.keyword) {
                const kw = filters.keyword.toLowerCase();
                const text = `${car.brand} ${car.model} ${car.location} ${car.category} ${car.licensePlate}`.toLowerCase();
                if (!text.includes(kw)) return false;
            }
            if (filters.startDate && filters.endDate && filters.endDate >= filters.startDate) {
                if (hasOverlap(car.id, filters.startDate, filters.endDate)) return false;
            }
            return true;
        });
    }

    function renderCars() {
        const list = filteredCars();
        const catOpts = getCategories().map(c => `<option value="${escapeHtml(c)}" ${filters.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("");
        return `
        <section class="page-header">
            <div class="container page-header-inner">
                <div><h1>Our Fleet</h1><p>Search and filter cars available across all Easy Riders pickup hubs.</p></div>
                <span class="badge badge-neutral">${list.length} vehicle(s) found</span>
            </div>
        </section>
        <div class="container" style="padding-top:24px;">
            ${renderFlash()}
            <form class="filter-bar" id="fleetFilterForm">
                <div class="filter-grid">
                    <div class="form-group">
                        <label class="form-label">Search</label>
                        <input name="keyword" value="${escapeHtml(filters.keyword)}" class="form-control" placeholder="Brand, model, hub..."/>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Category</label>
                        <select name="category" class="form-control"><option value="">All</option>${catOpts}</select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Transmission</label>
                        <select name="transmission" class="form-control">
                            <option value="">All</option>
                            <option value="Automatic" ${filters.transmission === "Automatic" ? "selected" : ""}>Automatic</option>
                            <option value="Manual" ${filters.transmission === "Manual" ? "selected" : ""}>Manual</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Fuel Type</label>
                        <select name="fuelType" class="form-control">
                            <option value="">All</option>
                            <option value="Petrol" ${filters.fuelType === "Petrol" ? "selected" : ""}>Petrol</option>
                            <option value="Diesel" ${filters.fuelType === "Diesel" ? "selected" : ""}>Diesel</option>
                            <option value="Electric" ${filters.fuelType === "Electric" ? "selected" : ""}>Electric</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Pickup</label>
                        <input type="date" name="startDate" value="${escapeHtml(filters.startDate)}" class="form-control"/>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Return</label>
                        <input type="date" name="endDate" value="${escapeHtml(filters.endDate)}" class="form-control"/>
                    </div>
                    <div class="form-group" style="display:flex; gap:8px;">
                        <button type="submit" class="btn btn-primary" style="flex:1;">Filter</button>
                        <button type="button" class="btn btn-outline" id="resetFleetBtn">Reset</button>
                    </div>
                </div>
            </form>

            ${list.length ? `<div class="car-grid">${list.map(c => carCardHtml(c, "Book Now")).join("")}</div>` : `
            <div class="card empty-state">
                <h3>No vehicles matched your search</h3>
                <p>Try clearing some filters or selecting different rental dates.</p>
                <button type="button" class="btn btn-primary" id="emptyResetBtn">Show All Vehicles</button>
            </div>`}
        </div>`;
    }

    function renderLogin(isAdminPortal) {
        return `
        <div class="auth-wrapper">
            <div class="auth-card ${isAdminPortal ? "admin-theme" : ""}">
                <div class="auth-header">
                    ${isAdminPortal ? `<span class="badge badge-neutral">Restricted Portal</span>` : `<span class="brand-mark" style="margin:0 auto;">ER</span>`}
                    <h1>${isAdminPortal ? "Admin Sign In" : "Welcome Back"}</h1>
                    <p>${isAdminPortal ? "Manage Easy Riders fleet, customers, and car bookings" : "Sign in to your Easy Riders customer account"}</p>
                </div>
                ${renderFlash()}
                <form id="loginForm" data-portal="${isAdminPortal ? "admin" : "user"}">
                    <div class="form-group">
                        <label class="form-label">${isAdminPortal ? "Admin Email" : "Email Address"}</label>
                        <input name="email" type="email" class="form-control" value="${isAdminPortal ? "admin@easyriders.com" : ""}" placeholder="${isAdminPortal ? "admin@easyriders.com" : "you@example.com"}" required/>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input name="password" type="password" class="form-control" value="${isAdminPortal ? "admin123" : ""}" placeholder="Enter password" required/>
                    </div>
                    <button type="submit" class="btn ${isAdminPortal ? "btn-dark" : "btn-primary"} btn-lg btn-block">
                        ${isAdminPortal ? "Sign In to Admin Dashboard" : "Sign In"}
                    </button>
                </form>
                <div class="demo-creds">
                    ${isAdminPortal
                        ? `<strong>Default Admin Credentials:</strong><br/>Email: <code>admin@easyriders.com</code> · Password: <code>admin123</code>`
                        : `<strong>Demo Customer Account:</strong><br/>Email: <code>rahul@easyriders.com</code> · Password: <code>user123</code>`}
                </div>
                <div class="auth-footer">
                    ${isAdminPortal
                        ? `Looking to rent a car? <a href="#login" data-nav="login">Customer Login</a>`
                        : `New to Easy Riders? <a href="#register" data-nav="register">Create an account</a><br/><span style="display:inline-block;margin-top:6px;">Staff member? <a href="#admin-login" data-nav="admin-login">Go to Admin Login</a></span>`}
                </div>
            </div>
        </div>`;
    }

    function renderRegister() {
        return `
        <div class="auth-wrapper">
            <div class="auth-card wide">
                <div class="auth-header">
                    <span class="brand-mark" style="margin:0 auto;">ER</span>
                    <h1>Create Your Account</h1>
                    <p>Join Easy Riders to book cars quickly and manage your trips</p>
                </div>
                ${renderFlash()}
                <form id="registerForm">
                    <div class="form-grid">
                        <div class="form-group full"><label class="form-label">Full Name</label><input name="fullName" class="form-control" placeholder="e.g. Priya Nair" required/></div>
                        <div class="form-group full"><label class="form-label">Email Address</label><input name="email" type="email" class="form-control" placeholder="priya@example.com" required/></div>
                        <div class="form-group"><label class="form-label">Phone Number</label><input name="phone" class="form-control" placeholder="+91 98765 43210" required/></div>
                        <div class="form-group"><label class="form-label">Driving License No.</label><input name="licenseNumber" class="form-control" placeholder="DL-0420240012345" required/></div>
                        <div class="form-group"><label class="form-label">Password</label><input name="password" type="password" minlength="6" class="form-control" placeholder="Min. 6 characters" required/></div>
                        <div class="form-group"><label class="form-label">Confirm Password</label><input name="confirmPassword" type="password" minlength="6" class="form-control" placeholder="Re-enter password" required/></div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg btn-block">Create Account</button>
                </form>
                <div class="auth-footer">Already have an account? <a href="#login" data-nav="login">Sign in here</a></div>
            </div>
        </div>`;
    }

    function renderMyBookings() {
        const user = currentUser();
        if (!user) { setFlash("info", "Please sign in to view your bookings."); return renderLogin(false); }
        const list = state.bookings.filter(b => b.userId === user.id).slice().reverse();

        return `
        <section class="page-header">
            <div class="container page-header-inner">
                <div><h1>My Bookings</h1><p>Track all your Easy Riders reservations, pickup details, and trip status.</p></div>
                <a href="#cars" class="btn btn-primary" data-nav="cars">Book Another Car</a>
            </div>
        </section>
        <div class="container" style="padding-top:24px;">
            ${renderFlash()}
            ${list.length ? `
            <div class="card"><div class="table-wrap"><table>
                <thead><tr><th>Reference</th><th>Vehicle</th><th>Rental Dates</th><th>Pickup Hub</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                    ${list.map(b => {
                        const car = state.cars.find(c => c.id === b.carId);
                        return `<tr>
                            <td><span class="cell-primary">${escapeHtml(b.reference)}</span><div class="cell-secondary">${escapeHtml(b.createdAt)}</div></td>
                            <td><span class="cell-primary">${car ? escapeHtml(carDisplayName(car)) : "Vehicle"}</span><div class="cell-secondary">${car ? escapeHtml(car.licensePlate + " · " + car.category) : ""}</div></td>
                            <td>${b.startDate} → ${b.endDate}<div class="cell-secondary">${b.totalDays} day(s)</div></td>
                            <td>${escapeHtml(b.pickupLocation)}</td>
                            <td class="cell-primary">${money(b.totalPrice)}</td>
                            <td><span class="badge ${badgeForStatus(b.status)}">${b.status}</span></td>
                            <td>${b.status === "CONFIRMED" ? `<button type="button" class="btn btn-danger btn-sm" data-cancel-booking="${b.id}">Cancel</button>` : `<span class="cell-secondary">—</span>`}</td>
                        </tr>`;
                    }).join("")}
                </tbody>
            </table></div></div>` : `
            <div class="card empty-state">
                <h3>You have no bookings yet</h3>
                <p>Browse the Easy Riders fleet and reserve your first ride in seconds.</p>
                <a href="#cars" class="btn btn-primary" data-nav="cars">Browse Available Cars</a>
            </div>`}
        </div>`;
    }

    function adminSubnav(active) {
        const cls = r => active === r ? "btn btn-dark btn-sm" : "btn btn-outline btn-sm";
        return `<div class="admin-subnav">
            <a href="#admin-dashboard" class="${cls("admin-dashboard")}" data-nav="admin-dashboard">Overview</a>
            <a href="#admin-bookings" class="${cls("admin-bookings")}" data-nav="admin-bookings">All Bookings &amp; Renters</a>
            <a href="#admin-cars" class="${cls("admin-cars")}" data-nav="admin-cars">Manage Cars</a>
            <a href="#admin-users" class="${cls("admin-users")}" data-nav="admin-users">Registered Customers</a>
        </div>`;
    }

    function requireAdminHtml() {
        const user = currentUser();
        if (!user || user.role !== "ADMIN") {
            setFlash("danger", "Admin access required. Sign in with admin@easyriders.com / admin123.");
            return renderLogin(true);
        }
        return null;
    }

    function renderAdminDashboard() {
        const guard = requireAdminHtml(); if (guard) return guard;
        const availableCars = state.cars.filter(c => c.available).length;
        const activeBookings = state.bookings.filter(b => b.status === "CONFIRMED").length;
        const completed = state.bookings.filter(b => b.status === "COMPLETED").length;
        const cancelled = state.bookings.filter(b => b.status === "CANCELLED").length;
        const customers = state.users.filter(u => u.role === "USER").length;
        const revenue = state.bookings.filter(b => b.status !== "CANCELLED").reduce((sum, b) => sum + Number(b.totalPrice), 0);
        const recent = state.bookings.slice().reverse().slice(0, 6);

        return `
        <section class="page-header">
            <div class="container">
                <div class="page-header-inner">
                    <div><h1>Admin Dashboard</h1><p>Monitor Easy Riders fleet availability, active rentals, and who booked each car.</p></div>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="btn btn-primary" id="addCarModalBtn">+ Add New Car</button>
                        <a href="#admin-bookings" class="btn btn-dark" data-nav="admin-bookings">View All Bookings</a>
                    </div>
                </div>
                ${adminSubnav("admin-dashboard")}
            </div>
        </section>
        <div class="container" style="padding-top:24px;">
            ${renderFlash()}
            <div class="kpi-grid">
                <div class="kpi-card navy"><div class="kpi-label">Total Fleet</div><div class="kpi-value">${state.cars.length}</div><div class="kpi-sub">${availableCars} currently available</div></div>
                <div class="kpi-card"><div class="kpi-label">Total Bookings</div><div class="kpi-value">${state.bookings.length}</div><div class="kpi-sub">${activeBookings} confirmed · ${completed} completed</div></div>
                <div class="kpi-card blue"><div class="kpi-label">Registered Customers</div><div class="kpi-value">${customers}</div><div class="kpi-sub">Active customer accounts</div></div>
                <div class="kpi-card green"><div class="kpi-label">Total Revenue</div><div class="kpi-value">${money(revenue)}</div><div class="kpi-sub">${cancelled} cancelled excluded</div></div>
            </div>
            <div class="card">
                <div class="section-header" style="margin-bottom:16px;">
                    <div><h2 style="font-size:1.3rem;">Recent Car Bookings &amp; Customers</h2><p>Quick view of who has booked which vehicle.</p></div>
                    <a href="#admin-bookings" class="btn btn-outline btn-sm" data-nav="admin-bookings">See Full Report →</a>
                </div>
                <div class="table-wrap"><table>
                    <thead><tr><th>Ref</th><th>Customer (Who Booked)</th><th>Car Booked</th><th>Dates</th><th>Amount</th><th>Status</th></tr></thead>
                    <tbody>
                        ${recent.map(b => {
                            const u = state.users.find(x => x.id === b.userId);
                            const c = state.cars.find(x => x.id === b.carId);
                            return `<tr>
                                <td class="cell-primary">${escapeHtml(b.reference)}</td>
                                <td><div class="cell-primary">${u ? escapeHtml(u.fullName) : "-"}</div><div class="cell-secondary">${u ? escapeHtml(u.email + " · " + u.phone) : ""}</div></td>
                                <td><div class="cell-primary">${c ? escapeHtml(carDisplayName(c)) : "-"}</div><div class="cell-secondary">${c ? "Plate: " + escapeHtml(c.licensePlate) : ""}</div></td>
                                <td>${b.startDate} → ${b.endDate}<div class="cell-secondary">${b.totalDays} day(s)</div></td>
                                <td class="cell-primary">${money(b.totalPrice)}</td>
                                <td><span class="badge ${badgeForStatus(b.status)}">${b.status}</span></td>
                            </tr>`;
                        }).join("")}
                    </tbody>
                </table></div>
            </div>
        </div>`;
    }

    function renderAdminBookings() {
        const guard = requireAdminHtml(); if (guard) return guard;
        const list = state.bookings.slice().reverse().filter(b => {
            if (adminFilters.status && b.status !== adminFilters.status) return false;
            if (adminFilters.carId && String(b.carId) !== String(adminFilters.carId)) return false;
            if (adminFilters.keyword) {
                const u = state.users.find(x => x.id === b.userId);
                const c = state.cars.find(x => x.id === b.carId);
                const kw = adminFilters.keyword.toLowerCase();
                const hay = `${b.reference} ${u ? u.fullName + " " + u.email : ""} ${c ? c.brand + " " + c.model + " " + c.licensePlate : ""}`.toLowerCase();
                if (!hay.includes(kw)) return false;
            }
            return true;
        });

        const carOpts = state.cars.map(c => `<option value="${c.id}" ${String(adminFilters.carId) === String(c.id) ? "selected" : ""}>${escapeHtml(carDisplayName(c) + " (" + c.licensePlate + ")")}</option>`).join("");

        return `
        <section class="page-header">
            <div class="container">
                <div class="page-header-inner">
                    <div><h1>All Bookings &amp; Renters</h1><p>See every booked car, customer contact details, license number, and rental schedule.</p></div>
                    <span class="badge badge-neutral">${list.length} booking(s)</span>
                </div>
                ${adminSubnav("admin-bookings")}
            </div>
        </section>
        <div class="container" style="padding-top:24px;">
            ${renderFlash()}
            <form class="filter-bar" id="adminBookingFilterForm">
                <div class="filter-grid">
                    <div class="form-group"><label class="form-label">Search Customer / Car / Ref</label><input name="keyword" value="${escapeHtml(adminFilters.keyword)}" class="form-control" placeholder="Name, email, plate, ER-..."/></div>
                    <div class="form-group"><label class="form-label">Filter by Car</label><select name="carId" class="form-control"><option value="">All Vehicles</option>${carOpts}</select></div>
                    <div class="form-group"><label class="form-label">Status</label>
                        <select name="status" class="form-control">
                            <option value="">All Statuses</option>
                            <option value="CONFIRMED" ${adminFilters.status === "CONFIRMED" ? "selected" : ""}>CONFIRMED</option>
                            <option value="COMPLETED" ${adminFilters.status === "COMPLETED" ? "selected" : ""}>COMPLETED</option>
                            <option value="CANCELLED" ${adminFilters.status === "CANCELLED" ? "selected" : ""}>CANCELLED</option>
                        </select>
                    </div>
                    <div class="form-group" style="display:flex; gap:8px;">
                        <button type="submit" class="btn btn-primary" style="flex:1;">Apply</button>
                        <button type="button" class="btn btn-outline" id="resetAdminFilterBtn">Reset</button>
                    </div>
                </div>
            </form>
            <div class="card"><div class="table-wrap"><table>
                <thead><tr><th>Reference</th><th>Booked By (Customer)</th><th>Car Booked</th><th>Schedule</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
                <tbody>
                    ${list.length ? list.map(b => {
                        const u = state.users.find(x => x.id === b.userId);
                        const c = state.cars.find(x => x.id === b.carId);
                        return `<tr>
                            <td><div class="cell-primary">${escapeHtml(b.reference)}</div><div class="cell-secondary">${escapeHtml(b.createdAt)}</div></td>
                            <td><div class="cell-primary">${u ? escapeHtml(u.fullName) : "-"}</div><div class="cell-secondary">${u ? escapeHtml(u.email) : ""}</div><div class="cell-secondary">${u ? escapeHtml(u.phone + " · DL: " + u.licenseNumber) : ""}</div></td>
                            <td><div class="cell-primary">${c ? escapeHtml(carDisplayName(c)) : "-"}</div><div class="cell-secondary">${c ? escapeHtml(c.licensePlate + " · " + b.pickupLocation) : ""}</div>${b.notes ? `<div class="cell-secondary">Note: ${escapeHtml(b.notes)}</div>` : ""}</td>
                            <td>${b.startDate} → ${b.endDate}<div class="cell-secondary">${b.totalDays} day(s)</div></td>
                            <td class="cell-primary">${money(b.totalPrice)}</td>
                            <td><span class="badge ${badgeForStatus(b.status)}">${b.status}</span></td>
                            <td><div class="actions-inline">
                                <select class="status-select" data-status-select="${b.id}">
                                    <option value="CONFIRMED" ${b.status === "CONFIRMED" ? "selected" : ""}>CONFIRMED</option>
                                    <option value="COMPLETED" ${b.status === "COMPLETED" ? "selected" : ""}>COMPLETED</option>
                                    <option value="CANCELLED" ${b.status === "CANCELLED" ? "selected" : ""}>CANCELLED</option>
                                </select>
                                <button type="button" class="btn btn-dark btn-sm" data-save-status="${b.id}">Save</button>
                            </div></td>
                        </tr>`;
                    }).join("") : `<tr><td colspan="7" class="empty-state">No matching bookings found.</td></tr>`}
                </tbody>
            </table></div></div>
        </div>`;
    }

    function renderAdminCars() {
        const guard = requireAdminHtml(); if (guard) return guard;
        return `
        <section class="page-header">
            <div class="container">
                <div class="page-header-inner">
                    <div><h1>Manage Fleet</h1><p>Add, pause/enable, or delete vehicles and inspect booking counts.</p></div>
                    <button type="button" class="btn btn-primary" id="addCarModalBtn">+ Add New Car</button>
                </div>
                ${adminSubnav("admin-cars")}
            </div>
        </section>
        <div class="container" style="padding-top:24px;">
            ${renderFlash()}
            <div class="card"><div class="table-wrap"><table>
                <thead><tr><th>Vehicle</th><th>Specs</th><th>Rate / Day</th><th>Hub</th><th>Bookings</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                    ${state.cars.map(c => {
                        const count = state.bookings.filter(b => b.carId === c.id).length;
                        return `<tr>
                            <td><div style="display:flex;align-items:center;gap:12px;"><img class="thumb-car" src="${escapeHtml(c.imageUrl)}" alt="${escapeHtml(carDisplayName(c))}"/><div><div class="cell-primary">${escapeHtml(carDisplayName(c))}</div><div class="cell-secondary">${escapeHtml(c.licensePlate)}</div></div></div></td>
                            <td>${escapeHtml(c.category)}<div class="cell-secondary">${escapeHtml(c.transmission + " · " + c.fuelType + " · " + c.seats + " seats")}</div></td>
                            <td class="cell-primary">${money(c.pricePerDay)}</td>
                            <td>${escapeHtml(c.location)}</td>
                            <td><button type="button" class="badge badge-neutral" style="border:none;cursor:pointer;" data-view-car-bookings="${c.id}">${count} booked</button></td>
                            <td><span class="badge ${c.available ? "badge-available" : "badge-unavailable"}">${c.available ? "Available" : "Unavailable"}</span></td>
                            <td><div class="actions-inline">
                                <button type="button" class="btn btn-sm ${c.available ? "btn-outline" : "btn-success"}" data-toggle-car="${c.id}">${c.available ? "Pause" : "Enable"}</button>
                                <button type="button" class="btn btn-danger btn-sm" data-delete-car="${c.id}">Delete</button>
                            </div></td>
                        </tr>`;
                    }).join("")}
                </tbody>
            </table></div></div>
        </div>`;
    }

    function renderAdminUsers() {
        const guard = requireAdminHtml(); if (guard) return guard;
        const customers = state.users.filter(u => u.role === "USER").slice().reverse();
        return `
        <section class="page-header">
            <div class="container">
                <div class="page-header-inner">
                    <div><h1>Registered Customers</h1><p>View all customer accounts registered on Easy Riders and their booking counts.</p></div>
                    <span class="badge badge-neutral">${customers.length} customer(s)</span>
                </div>
                ${adminSubnav("admin-users")}
            </div>
        </section>
        <div class="container" style="padding-top:24px;">
            <div class="card"><div class="table-wrap"><table>
                <thead><tr><th>Customer</th><th>Email</th><th>Phone</th><th>Driving License</th><th>Joined</th><th>Bookings</th></tr></thead>
                <tbody>
                    ${customers.map(u => {
                        const count = state.bookings.filter(b => b.userId === u.id).length;
                        return `<tr>
                            <td class="cell-primary">${escapeHtml(u.fullName)}</td>
                            <td>${escapeHtml(u.email)}</td>
                            <td>${escapeHtml(u.phone)}</td>
                            <td>${escapeHtml(u.licenseNumber)}</td>
                            <td>${escapeHtml(u.createdAt)}</td>
                            <td><button type="button" class="badge badge-neutral" style="border:none;cursor:pointer;" data-view-user-bookings="${escapeHtml(u.email)}">${count} booking(s)</button></td>
                        </tr>`;
                    }).join("")}
                </tbody>
            </table></div></div>
        </div>`;
    }

    function openModal(innerHtml) {
        const root = document.getElementById("modalRoot");
        const card = document.getElementById("modalCard");
        card.innerHTML = `<button type="button" class="modal-close" id="modalCloseBtn" aria-label="Close">×</button>${innerHtml}`;
        root.classList.remove("hidden");
        root.setAttribute("aria-hidden", "false");
        document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    }

    function closeModal() {
        const root = document.getElementById("modalRoot");
        root.classList.add("hidden");
        root.setAttribute("aria-hidden", "true");
    }

    function openCarModal(carId) {
        const car = state.cars.find(c => c.id === Number(carId));
        if (!car) return;
        const user = currentUser();
        const upcoming = state.bookings.filter(b => b.carId === car.id && b.status === "CONFIRMED" && b.endDate >= todayISO());
        const defStart = addDaysISO(1);
        const defEnd = addDaysISO(3);

        openModal(`
            <div class="detail-grid" style="margin-top:8px;">
                <div>
                    <div class="detail-image"><img src="${escapeHtml(car.imageUrl)}" alt="${escapeHtml(carDisplayName(car))}"/></div>
                    <h2>${escapeHtml(carDisplayName(car))}</h2>
                    <p style="color:#475569; margin:8px 0 14px;">${escapeHtml(car.description || "")}</p>
                    <div class="specs-table">
                        <div class="spec-box"><span>Category</span><strong>${escapeHtml(car.category)}</strong></div>
                        <div class="spec-box"><span>Transmission</span><strong>${escapeHtml(car.transmission)}</strong></div>
                        <div class="spec-box"><span>Fuel</span><strong>${escapeHtml(car.fuelType)}</strong></div>
                        <div class="spec-box"><span>Seats</span><strong>${car.seats}</strong></div>
                        <div class="spec-box"><span>Hub</span><strong>${escapeHtml(car.location)}</strong></div>
                        <div class="spec-box"><span>Plate</span><strong>${escapeHtml(car.licensePlate)}</strong></div>
                    </div>
                    <div class="booked-slots">
                        <h3>Reserved Date Windows</h3>
                        ${upcoming.length ? upcoming.map(s => `<div class="booked-slot-item"><strong>${s.startDate} → ${s.endDate}</strong><span class="badge badge-neutral">Booked</span></div>`).join("") : `<p class="cell-secondary">No upcoming bookings — all future dates are open!</p>`}
                    </div>
                </div>
                <aside class="card" style="box-shadow:none;">
                    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:12px;">
                        <h3>Book This Car</h3>
                        <div class="price-tag"><strong>${money(car.pricePerDay)}</strong><span> / day</span></div>
                    </div>
                    <div id="modalAlert"></div>
                    ${car.available ? `
                    <form id="modalBookingForm">
                        <div class="form-group"><label class="form-label">Pickup Date</label><input type="date" id="mStart" name="startDate" min="${todayISO()}" value="${defStart}" class="form-control" required/></div>
                        <div class="form-group"><label class="form-label">Return Date</label><input type="date" id="mEnd" name="endDate" min="${defStart}" value="${defEnd}" class="form-control" required/></div>
                        <div class="form-group"><label class="form-label">Pickup Location</label><input type="text" name="pickupLocation" value="${escapeHtml(car.location)}" class="form-control" required/></div>
                        <div class="form-group"><label class="form-label">Trip Notes (Optional)</label><textarea rows="2" name="notes" class="form-control" placeholder="Child seat, late pickup..."></textarea></div>
                        <div class="price-summary">
                            <div class="price-summary-row"><span>Daily Rate</span><strong>${money(car.pricePerDay)}</strong></div>
                            <div class="price-summary-row"><span>Duration (inclusive)</span><strong id="mDays">3 days</strong></div>
                            <div class="price-summary-total"><span>Estimated Total</span><span id="mTotal">${money(car.pricePerDay * 3)}</span></div>
                        </div>
                        ${user ? `<button type="submit" class="btn btn-primary btn-lg btn-block">Confirm Booking</button>`
                               : `<button type="button" class="btn btn-primary btn-lg btn-block" id="modalGoLoginBtn">Login to Confirm Booking</button>`}
                    </form>` : `<div class="alert alert-danger">This car is currently paused by the admin.</div>`}
                </aside>
            </div>
        `);

        const mStart = document.getElementById("mStart");
        const mEnd = document.getElementById("mEnd");
        const mDays = document.getElementById("mDays");
        const mTotal = document.getElementById("mTotal");

        function updateEst() {
            if (!mStart || !mEnd) return;
            if (mEnd.value < mStart.value) { mDays.textContent = "Invalid range"; mTotal.textContent = "-"; return; }
            const d = inclusiveDays(mStart.value, mEnd.value);
            mDays.textContent = d + (d === 1 ? " day" : " days");
            mTotal.textContent = money(d * car.pricePerDay);
        }
        if (mStart && mEnd) {
            mStart.addEventListener("change", () => { if (mEnd.value < mStart.value) mEnd.value = mStart.value; mEnd.min = mStart.value; updateEst(); });
            mEnd.addEventListener("change", updateEst);
            updateEst();
        }
        const goLogin = document.getElementById("modalGoLoginBtn");
        if (goLogin) goLogin.addEventListener("click", () => { closeModal(); navigate("login"); });

        const form = document.getElementById("modalBookingForm");
        if (form) {
            form.addEventListener("submit", e => {
                e.preventDefault();
                if (!user) { closeModal(); navigate("login"); return; }
                const fd = new FormData(form);
                const startDate = String(fd.get("startDate"));
                const endDate = String(fd.get("endDate"));
                const alertEl = document.getElementById("modalAlert");
                if (startDate < todayISO()) { alertEl.innerHTML = `<div class="alert alert-danger">Pickup date cannot be in the past.</div>`; return; }
                if (endDate < startDate) { alertEl.innerHTML = `<div class="alert alert-danger">Return date must be on or after pickup date.</div>`; return; }
                if (hasOverlap(car.id, startDate, endDate)) { alertEl.innerHTML = `<div class="alert alert-danger">Sorry, this car is already booked during those dates.</div>`; return; }

                const days = inclusiveDays(startDate, endDate);
                const ref = "ER-" + Math.random().toString(36).slice(2, 10).toUpperCase();
                state.bookings.push({
                    id: state.nextBookingId++,
                    reference: ref,
                    userId: user.id,
                    carId: car.id,
                    startDate,
                    endDate,
                    totalDays: days,
                    totalPrice: days * car.pricePerDay,
                    pickupLocation: String(fd.get("pickupLocation")).trim(),
                    notes: String(fd.get("notes") || "").trim(),
                    status: "CONFIRMED",
                    createdAt: todayISO()
                });
                saveState();
                closeModal();
                setFlash("success", `Booking confirmed! Reference: ${ref} for ${carDisplayName(car)}.`);
                navigate(user.role === "ADMIN" ? "admin-bookings" : "my-bookings");
            });
        }
    }

    function openAddCarModal() {
        openModal(`
            <h2>Add New Vehicle</h2>
            <p class="cell-secondary" style="margin-bottom:16px;">Add a vehicle to the Easy Riders fleet (stored in browser preview state).</p>
            <div id="addCarAlert"></div>
            <form id="addCarForm">
                <div class="form-grid">
                    <div class="form-group"><label class="form-label">Brand</label><input name="brand" class="form-control" placeholder="e.g. Kia" required/></div>
                    <div class="form-group"><label class="form-label">Model</label><input name="model" class="form-control" placeholder="e.g. Seltos GTX" required/></div>
                    <div class="form-group"><label class="form-label">Year</label><input name="year" type="number" min="2005" max="2027" value="2025" class="form-control" required/></div>
                    <div class="form-group"><label class="form-label">License Plate</label><input name="licensePlate" class="form-control" placeholder="ER-SUV-9012" required/></div>
                    <div class="form-group"><label class="form-label">Category</label>
                        <select name="category" class="form-control"><option>SUV</option><option>Sedan</option><option>Hatchback</option><option>Electric</option><option>Luxury</option><option>Convertible</option></select>
                    </div>
                    <div class="form-group"><label class="form-label">Transmission</label><select name="transmission" class="form-control"><option>Automatic</option><option>Manual</option></select></div>
                    <div class="form-group"><label class="form-label">Fuel Type</label><select name="fuelType" class="form-control"><option>Petrol</option><option>Diesel</option><option>Electric</option></select></div>
                    <div class="form-group"><label class="form-label">Seats</label><input name="seats" type="number" min="2" max="12" value="5" class="form-control" required/></div>
                    <div class="form-group"><label class="form-label">Price / Day ($)</label><input name="pricePerDay" type="number" min="10" step="0.01" value="85" class="form-control" required/></div>
                    <div class="form-group"><label class="form-label">Pickup Hub</label><input name="location" class="form-control" value="Downtown Hub" required/></div>
                    <div class="form-group full"><label class="form-label">Description</label><textarea name="description" rows="2" class="form-control" placeholder="Key highlights..."></textarea></div>
                </div>
                <button type="submit" class="btn btn-primary btn-lg">Add Vehicle</button>
            </form>
        `);

        document.getElementById("addCarForm").addEventListener("submit", e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const plate = String(fd.get("licensePlate")).trim().toUpperCase();
            if (state.cars.some(c => c.licensePlate.toUpperCase() === plate)) {
                document.getElementById("addCarAlert").innerHTML = `<div class="alert alert-danger">A vehicle with plate ${escapeHtml(plate)} already exists.</div>`;
                return;
            }
            const cat = String(fd.get("category"));
            const car = {
                id: state.nextCarId++,
                brand: String(fd.get("brand")).trim(),
                model: String(fd.get("model")).trim(),
                year: Number(fd.get("year")),
                category: cat,
                transmission: String(fd.get("transmission")),
                fuelType: String(fd.get("fuelType")),
                seats: Number(fd.get("seats")),
                licensePlate: plate,
                pricePerDay: Number(fd.get("pricePerDay")),
                location: String(fd.get("location")).trim(),
                imageUrl: categoryImage(cat),
                available: true,
                description: String(fd.get("description") || "Well-maintained Easy Riders fleet vehicle.").trim()
            };
            state.cars.push(car);
            saveState();
            closeModal();
            setFlash("success", `Added ${carDisplayName(car)} to the fleet.`);
            navigate("admin-cars");
        });
    }

    function bindEvents() {
        const closeFlashBtn = document.getElementById("closeFlashBtn");
        if (closeFlashBtn) closeFlashBtn.addEventListener("click", () => closeFlashBtn.closest(".alert").remove());

        document.querySelectorAll("[data-open-car]").forEach(btn => {
            btn.addEventListener("click", () => openCarModal(btn.getAttribute("data-open-car")));
        });

        const heroForm = document.getElementById("heroSearchForm");
        if (heroForm) {
            heroForm.addEventListener("submit", e => {
                e.preventDefault();
                const fd = new FormData(heroForm);
                filters.keyword = String(fd.get("keyword") || "").trim();
                filters.category = String(fd.get("category") || "");
                filters.startDate = String(fd.get("startDate") || "");
                filters.endDate = String(fd.get("endDate") || "");
                navigate("cars");
            });
        }

        const fleetForm = document.getElementById("fleetFilterForm");
        if (fleetForm) {
            fleetForm.addEventListener("submit", e => {
                e.preventDefault();
                const fd = new FormData(fleetForm);
                filters = {
                    keyword: String(fd.get("keyword") || "").trim(),
                    category: String(fd.get("category") || ""),
                    transmission: String(fd.get("transmission") || ""),
                    fuelType: String(fd.get("fuelType") || ""),
                    startDate: String(fd.get("startDate") || ""),
                    endDate: String(fd.get("endDate") || "")
                };
                render("cars");
            });
        }

        const resetBtn = document.getElementById("resetFleetBtn") || document.getElementById("emptyResetBtn");
        if (resetBtn) {
            resetBtn.addEventListener("click", () => {
                filters = { keyword: "", category: "", transmission: "", fuelType: "", startDate: "", endDate: "" };
                render("cars");
            });
        }

        const loginForm = document.getElementById("loginForm");
        if (loginForm) {
            loginForm.addEventListener("submit", e => {
                e.preventDefault();
                const portal = loginForm.getAttribute("data-portal");
                const fd = new FormData(loginForm);
                const email = String(fd.get("email") || "").trim().toLowerCase();
                const password = String(fd.get("password") || "");
                const user = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
                if (!user) {
                    setFlash("danger", "Invalid email or password. Please try again.");
                    render(portal === "admin" ? "admin-login" : "login");
                    return;
                }
                if (portal === "admin" && user.role !== "ADMIN") {
                    setFlash("danger", "That account does not have Admin privileges.");
                    render("admin-login");
                    return;
                }
                saveSession(user);
                navigate(user.role === "ADMIN" ? "admin-dashboard" : "cars");
            });
        }

        const regForm = document.getElementById("registerForm");
        if (regForm) {
            regForm.addEventListener("submit", e => {
                e.preventDefault();
                const fd = new FormData(regForm);
                const email = String(fd.get("email") || "").trim().toLowerCase();
                const password = String(fd.get("password") || "");
                const confirm = String(fd.get("confirmPassword") || "");
                if (password !== confirm) { setFlash("danger", "Passwords do not match."); render("register"); return; }
                if (state.users.some(u => u.email.toLowerCase() === email)) { setFlash("danger", "An account with this email already exists."); render("register"); return; }
                state.users.push({
                    id: state.nextUserId++,
                    fullName: String(fd.get("fullName")).trim(),
                    email,
                    password,
                    phone: String(fd.get("phone")).trim(),
                    licenseNumber: String(fd.get("licenseNumber")).trim().toUpperCase(),
                    role: "USER",
                    createdAt: todayISO()
                });
                saveState();
                setFlash("success", "Account created successfully! Please sign in to start booking with Easy Riders.");
                navigate("login");
            });
        }

        document.querySelectorAll("[data-cancel-booking]").forEach(btn => {
            btn.addEventListener("click", () => {
                if (!window.confirm("Cancel this booking?")) return;
                const b = state.bookings.find(x => x.id === Number(btn.getAttribute("data-cancel-booking")));
                if (b) { b.status = "CANCELLED"; saveState(); setFlash("success", `Booking ${b.reference} has been cancelled.`); render("my-bookings"); }
            });
        });

        const addCarBtn = document.getElementById("addCarModalBtn");
        if (addCarBtn) addCarBtn.addEventListener("click", openAddCarModal);

        const adminFilterForm = document.getElementById("adminBookingFilterForm");
        if (adminFilterForm) {
            adminFilterForm.addEventListener("submit", e => {
                e.preventDefault();
                const fd = new FormData(adminFilterForm);
                adminFilters = {
                    keyword: String(fd.get("keyword") || "").trim(),
                    carId: String(fd.get("carId") || ""),
                    status: String(fd.get("status") || "")
                };
                render("admin-bookings");
            });
        }

        const resetAdminFilterBtn = document.getElementById("resetAdminFilterBtn");
        if (resetAdminFilterBtn) {
            resetAdminFilterBtn.addEventListener("click", () => {
                adminFilters = { keyword: "", carId: "", status: "" };
                render("admin-bookings");
            });
        }

        document.querySelectorAll("[data-save-status]").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("data-save-status"));
                const sel = document.querySelector(`[data-status-select="${id}"]`);
                const b = state.bookings.find(x => x.id === id);
                if (b && sel) {
                    b.status = sel.value;
                    saveState();
                    setFlash("success", `Updated booking ${b.reference} to ${b.status}.`);
                    render("admin-bookings");
                }
            });
        });

        document.querySelectorAll("[data-toggle-car]").forEach(btn => {
            btn.addEventListener("click", () => {
                const c = state.cars.find(x => x.id === Number(btn.getAttribute("data-toggle-car")));
                if (c) {
                    c.available = !c.available;
                    saveState();
                    setFlash("success", `${carDisplayName(c)} is now marked as ${c.available ? "Available" : "Unavailable"}.`);
                    render("admin-cars");
                }
            });
        });

        document.querySelectorAll("[data-delete-car]").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("data-delete-car"));
                const c = state.cars.find(x => x.id === id);
                if (!c) return;
                if (state.bookings.some(b => b.carId === id)) {
                    setFlash("danger", `Cannot delete ${carDisplayName(c)} because it has booking history. Mark it Unavailable instead.`);
                    render("admin-cars");
                    return;
                }
                if (!window.confirm(`Delete ${carDisplayName(c)}?`)) return;
                state.cars = state.cars.filter(x => x.id !== id);
                saveState();
                setFlash("success", "Vehicle removed from the fleet.");
                render("admin-cars");
            });
        });

        document.querySelectorAll("[data-view-car-bookings]").forEach(btn => {
            btn.addEventListener("click", () => {
                adminFilters = { keyword: "", carId: btn.getAttribute("data-view-car-bookings"), status: "" };
                navigate("admin-bookings");
            });
        });

        document.querySelectorAll("[data-view-user-bookings]").forEach(btn => {
            btn.addEventListener("click", () => {
                adminFilters = { keyword: btn.getAttribute("data-view-user-bookings"), carId: "", status: "" };
                navigate("admin-bookings");
            });
        });
    }

    function render(route) {
        const cleanRoute = route || "home";
        renderNavbar(cleanRoute);
        const main = document.getElementById("appMain");
        switch (cleanRoute) {
            case "cars": main.innerHTML = renderCars(); break;
            case "login": main.innerHTML = renderLogin(false); break;
            case "admin-login": main.innerHTML = renderLogin(true); break;
            case "register": main.innerHTML = renderRegister(); break;
            case "my-bookings": main.innerHTML = renderMyBookings(); break;
            case "admin-dashboard": main.innerHTML = renderAdminDashboard(); break;
            case "admin-bookings": main.innerHTML = renderAdminBookings(); break;
            case "admin-cars": main.innerHTML = renderAdminCars(); break;
            case "admin-users": main.innerHTML = renderAdminUsers(); break;
            default: main.innerHTML = renderHome(); break;
        }
        bindEvents();
        window.scrollTo({ top: 0, behavior: "auto" });
    }

    function navigate(route) {
        if (window.location.hash !== "#" + route) {
            window.location.hash = route;
        } else {
            render(route);
        }
    }

    document.addEventListener("click", e => {
        const target = e.target.closest("[data-nav]");
        if (target) {
            e.preventDefault();
            navigate(target.getAttribute("data-nav"));
        }
    });

    document.getElementById("modalRoot").addEventListener("click", e => {
        if (e.target.id === "modalRoot") closeModal();
    });

    window.addEventListener("hashchange", () => {
        render(window.location.hash.replace(/^#/, "") || "home");
    });

    render(window.location.hash.replace(/^#/, "") || "home");
})();
