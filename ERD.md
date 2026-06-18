Absolutely. If you're drawing this on paper for an assignment or exam, the ERD would usually look like rectangles (entities) connected by relationship lines showing **1-to-Many (1:M)** cardinalities.

Here's a Mermaid ERD that closely matches what you should draw by hand:

```mermaid
erDiagram

    CUSTOMER ||--o{ RESERVATION_RENTAL : makes
    VEHICLE ||--o{ RESERVATION_RENTAL : assigned_to
    USERS ||--o{ RESERVATION_RENTAL : records

    CUSTOMER {
        int Customer_ID PK
        string Full_Name
        string National_ID
        string Phone
        string Email
        string Address
    }

    VEHICLE {
        int Vehicle_ID PK
        string Plate_Number
        string Brand
        string Model
        int Year
        string Vehicle_Type
        decimal Purchase_Price
        string Status
    }

    USERS {
        int User_ID PK
        string UserName
        string Password
        string Role
    }

    RESERVATION_RENTAL {
        int Reservation_Rental_ID PK
        date Reservation_Date
        date Start_Date
        date End_Date
        string Reservation_Status
        date Rental_Date
        date Return_Date
        decimal Rental_Fee
        string Rental_Status

        int Customer_ID FK
        int Vehicle_ID FK
        int User_ID FK
    }
```

### What it looks like on paper

```text
+------------------+
|    CUSTOMER      |
+------------------+
| PK Customer_ID   |
| Full_Name        |
| National_ID      |
| Phone            |
| Email            |
| Address          |
+------------------+
         |
         | 1
         |
         | M
+---------------------------+
|   RESERVATION_RENTAL      |
+---------------------------+
| PK Reservation_Rental_ID  |
| Reservation_Date          |
| Start_Date                |
| End_Date                  |
| Reservation_Status        |
| Rental_Date               |
| Return_Date               |
| Rental_Fee                |
| Rental_Status             |
| FK Customer_ID            |
| FK Vehicle_ID             |
| FK User_ID                |
+---------------------------+
      ^                ^
      |                |
    M |                | M
      |                |
    1 |                | 1
      |                |
+-------------+   +-------------+
|   VEHICLE   |   |    USERS    |
+-------------+   +-------------+
|PK Vehicle_ID|   |PK User_ID   |
|Plate_Number |   |UserName     |
|Brand        |   |Password     |
|Model        |   |Role         |
|Year         |   +-------------+
|Vehicle_Type |
|PurchasePrice|
|Status       |
+-------------+
```

### Crow's Foot notation to draw

Use these cardinalities:

```text
CUSTOMER           1 --------< M RESERVATION_RENTAL

VEHICLE            1 --------< M RESERVATION_RENTAL

USERS              1 --------< M RESERVATION_RENTAL
```

This is the simplest and most correct ERD for your project and is usually what lecturers expect before moving to the DFD. The next step would be the **Level 0 Context Diagram (DFD)** using the proper DFD symbols:

* External Entity (rectangle)
* Process (circle)
* Data Flow (arrow)

which is much simpler than the ERD.
