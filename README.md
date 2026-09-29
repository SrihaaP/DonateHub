# DonateHub | Give What Matters ♥

**DonateHub** is a full-stack donation management and distribution tracking platform built with **Spring Boot** and modern **HTML5/CSS3/JavaScript**. It connects donors, donation drives, recipients, and distributed items into a single, cohesive workflow.

---

## 🌟 Key Features

- **📊 Centralized Dashboard**: Real-time overview of active donation drives, registered donors, item inventory, and distribution statistics.
- **◈ Donation Drives**: Organize and manage community drives with target goals, locations, dates, and progress indicators.
- **♙ Donor Management**: Track donor contact details, history of contributions, and donor profiles.
- **▣ Donated Items Inventory**: Catalog donated items with category classification (`CLOTHING`, `FOOD`, `BOOKS`, `ELECTRONICS`, `MEDICAL`, `OTHER`), condition, and quantity.
- **👥 Recipient Management**: Register and manage recipients/organizations in need of aid.
- **📦 Distribution Tracking**: Record and monitor item distributions to recipients, tracking fulfillment and dates.
- **🎨 Modern UI**: Clean, responsive interface styled with DM Sans and Plus Jakarta Sans typography.

---

## 🛠 Tech Stack

- **Backend**:
  - Java 17
  - Spring Boot (Spring Data JPA, Spring Web MVC, Hibernate, Jakarta Validation)
- **Database**:
  - MySQL Database (`donatehub_db`)
- **Frontend**:
  - HTML5, CSS3, Modern JavaScript (Vanilla)
- **Build Tool**:
  - Apache Maven (Maven Wrapper included)

---

## 🚀 Getting Started

### Prerequisites

- **Java JDK 17** or higher installed and configured on your `PATH`.
- **MySQL Server** installed and running on port `3306`.
- **Maven** (optional, `./mvnw` wrapper is included).

### 1. Database Configuration

Create the MySQL database:

```sql
CREATE DATABASE donatehub_db;
```

Update your database credentials in `src/main/resources/application.properties` if needed:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/donatehub_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 2. Running the Application

Using the Maven wrapper:

**On Windows (PowerShell/CMD):**
```bash
./mvnw.cmd spring-boot:run
```

**On Linux/macOS:**
```bash
./mvnw spring-boot:run
```

Once started, open your browser and navigate to:
```
http://localhost:8080
```

---

## 📁 Project Structure

```
DonateHub/
├── src/
│   ├── main/
│   │   ├── java/com/example/donatehub/
│   │   │   ├── Controller/      # REST API Controllers (Drive, Donor, Item, Recipient, Distribution)
│   │   │   ├── Entity/          # JPA Entities
│   │   │   ├── Enum/            # ItemCategory, ItemCondition
│   │   │   ├── Exception/       # Global exception handlers
│   │   │   ├── Repository/      # Spring Data JPA Repositories
│   │   │   ├── Service/         # Business logic layer
│   │   │   └── DonateHubApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/          # Web frontend (index.html, script.js, style.css)
│   └── test/
├── pom.xml
└── README.md
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
