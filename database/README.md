# Database Setup & Maintenance — Easy Riders

This folder keeps the **Easy Riders** database schema and seed scripts under version control so the repository stays clean and reproducible.

## Default Mode: Embedded H2 (Zero Setup)
- By default, the app uses a persistent file-based H2 database stored locally at `./data/easyriders.mv.db`.
- Tables are managed automatically via Hibernate (`spring.jpa.hibernate.ddl-auto=update`).
- `DataInitializer.java` automatically seeds:
  - Admin account (`admin@easyriders.com` / `admin123`)
  - Demo customers (`rahul@easyriders.com`, `ananya@easyriders.com` / `user123`)
  - 8 sample vehicles and 3 sample bookings
- **Why `./data/` is in `.gitignore`:** Live binary `.mv.db` files change on every request/booking and shouldn't be committed to Git (to avoid merge conflicts or file corruption). Every developer who clones the repo automatically gets a fresh seeded database on first run.

## Switching to MySQL (Production / Local MySQL Server)
1. Optional: Run the version-controlled SQL scripts on your MySQL server:
   ```bash
   mysql -u root -p < database/schema-mysql.sql
   mysql -u root -p < database/sample-data-mysql.sql
   ```
   *(Hibernate can also create/update the tables automatically if you skip this step.)*
2. Configure environment variables (see `.env.example` in the repo root):
   - `DB_HOST` (default `localhost`)
   - `DB_PORT` (default `3306`)
   - `DB_NAME` (default `easy_riders`)
   - `DB_USERNAME` (default `root`)
   - `DB_PASSWORD` (default `root`)
3. Start Spring Boot with the `mysql` profile:
   ```bash
   mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=mysql"
   ```

## Tables & Relationships
- `users` — customer and admin accounts (`role`: `USER` / `ADMIN`, BCrypt password hash)
- `cars` — vehicle fleet details, daily pricing, pickup hub, availability flag
- `bookings` — rental reservations linking `user_id` -> `users(id)` and `car_id` -> `cars(id)` with indexed date columns for fast overlap detection
