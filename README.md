# Order Management Application

A complete web application for managing sales orders with customer information, item selection, and automatic calculations.

## Technology Stack

### Backend
- **.NET Core 6.0** - Web API framework
- **Entity Framework Core** - ORM for database operations
- **SQL Server** - Relational database
- **C#** - Programming language

### Frontend
- **React 18** - UI library with functional components
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Responsive styling

### Architecture
- **N-Tier Layered Architecture**
  - API Layer (Controllers, DTOs)
  - Application Layer (Services, Business Logic)
  - Domain Layer (Entities)
  - Infrastructure Layer (Repositories, Data Access)

## Project Structure

```
order-management-app/
├── Backend/
│   ├── API/
│   │   ├── Controllers/
│   │   │   └── OrdersController.cs
│   │   └── Models/
│   │       ├── ClientDto.cs
│   │       ├── ItemDto.cs
│   │       ├── OrderDto.cs
│   │       └── OrderItemDto.cs
│   ├── Application/
│   │   ├── Interfaces/
│   │   │   ├── IClientRepository.cs
│   │   │   ├── IItemRepository.cs
│   │   │   ├── IOrderRepository.cs
│   │   │   └── IOrderService.cs
│   │   └── Services/
│   │       └── OrderService.cs
│   ├── Domain/
│   │   └── Entities/
│   │       ├── Client.cs
│   │       ├── Item.cs
│   │       ├── Order.cs
│   │       └── OrderItem.cs
│   ├── Infrastructure/
│   │   ├── Data/
│   │   │   ├── OrderManagementContext.cs
│   │   │   └── DatabaseScript.sql
│   │   └── Repositories/
│   │       ├── ClientRepository.cs
│   │       ├── ItemRepository.cs
│   │       └── OrderRepository.cs
│   └── OrderManagement.API.csproj
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── OrderForm.jsx
│   │   │   ├── OrderItemsTable.jsx
│   │   │   ├── OrderItemRow.jsx
│   │   │   └── OrderSummary.jsx
│   │   ├── pages/
│   │   │   └── SalesOrder.jsx
│   │   ├── redux/
│   │   │   ├── slices/
│   │   │   │   └── orderSlice.js
│   │   │   └── store.js
│   │   ├── services/
│   │   │   └── api.js
│   │   └── styles/
│   │       ├── SalesOrder.css
│   │       ├── OrderItemsTable.css
│   │       └── OrderSummary.css
│   └── package.json
└── SETUP_GUIDE.md
```

## Key Features

### Sales Order Page
1. **Customer Selection**
   - Dropdown list of customers from database
   - Auto-fill of customer address fields
   - Editable address fields

2. **Order Information**
   - Auto-generated invoice number
   - Invoice date selection
   - Reference number input
   - General notes field

3. **Order Items**
   - Item selection via Item Code or Description dropdown
   - Quantity and tax rate input
   - Automatic calculation of amounts:
     - Excl Amount = Quantity × Price
     - Tax Amount = Excl Amount × Tax Rate / 100
     - Incl Amount = Excl Amount + Tax Amount
   - Edit/Delete individual items
   - Add multiple items

4. **Order Summary**
   - Total Excl (excluding tax)
   - Total Tax
   - Total Incl (including tax)

5. **Save Functionality**
   - Save complete order to database
   - Validation before saving

### Database
- **Clients Table** - Customer master data
- **Items Table** - Product/service master data
- **Orders Table** - Order header information
- **OrderItems Table** - Individual line items in each order

## Setup Instructions

### Backend Setup
1. Ensure SQL Server is installed and running
2. Update connection string in `appsettings.json`
3. Run database script: `Backend/Infrastructure/Data/DatabaseScript.sql`
4. Restore NuGet packages: `dotnet restore`
5. Run migrations: `dotnet ef database update`
6. Start API: `dotnet run` (runs on http://localhost:5000)

### Frontend Setup
1. Navigate to Frontend folder: `cd Frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm start` (runs on http://localhost:3000)

## API Endpoints

### Clients
- `GET /api/orders/clients` - List all clients
- `GET /api/orders/clients/{id}` - Get specific client

### Items
- `GET /api/orders/items` - List all items

### Orders
- `GET /api/orders` - List all orders
- `GET /api/orders/{id}` - Get specific order
- `POST /api/orders` - Create new order
- `PUT /api/orders/{id}` - Update order
- `DELETE /api/orders/{id}` - Delete order

## Future Enhancements
- [ ] Print order functionality (PDF/Crystal Reports)
- [ ] Edit existing orders
- [ ] Order search and filtering
- [ ] User authentication and authorization
- [ ] Email order confirmation
- [ ] Order history and tracking
- [ ] Customer portal
- [ ] Dashboard with analytics
- [ ] Inventory management

## Database Schema

### Clients
- ClientId (PK)
- ClientName
- Address1, Address2, Address3
- Suburb, State, PostCode

### Items
- ItemId (PK)
- ItemCode (Unique)
- Description
- Price

### Orders
- OrderId (PK)
- InvoiceNo (Unique)
- ClientId (FK)
- InvoiceDate
- ReferenceNo
- Note
- TotalExcl, TotalTax, TotalIncl

### OrderItems
- OrderItemId (PK)
- OrderId (FK)
- ItemId (FK)
- Quantity
- Price
- TaxRate
- ExclAmount, TaxAmount, InclAmount
- Note

## Contact & Support
For issues or questions, please refer to the SETUP_GUIDE.md file or contact the development team.
