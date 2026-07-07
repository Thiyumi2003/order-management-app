# Order Management App - Setup Guide

## Backend Setup (.NET Core)

### 1. Prerequisites
- .NET 6.0 SDK or later
- SQL Server (Express, Developer, or any edition)
- Visual Studio or Visual Studio Code

### 2. Database Setup
1. Open SQL Server Management Studio (SSMS)
2. Run the script in `/Backend/Infrastructure/Data/DatabaseScript.sql`
3. Update the connection string in `appsettings.json`

Example Connection String:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=OrderManagementDB;Trusted_Connection=true;"
}
```

### 3. Project Structure
- **API**: Controllers and DTOs
- **Application**: Business logic services and interfaces
- **Domain**: Core entities
- **Infrastructure**: Database context, repositories, and data access

### 4. Dependency Injection Setup (Startup.cs or Program.cs)
```csharp
// Configure DbContext
services.AddDbContext<OrderManagementContext>(options =>
    options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

// Register Repositories
services.AddScoped<IClientRepository, ClientRepository>();
services.AddScoped<IItemRepository, ItemRepository>();
services.AddScoped<IOrderRepository, OrderRepository>();

// Register Services
services.AddScoped<IOrderService, OrderService>();

// Add CORS for React frontend
services.AddCors(options =>
{
    options.AddPolicy("AllowReact", builder =>
        builder.WithOrigins("http://localhost:3000")
            .AllowAnyMethod()
            .AllowAnyHeader());
});

app.UseCors("AllowReact");
```

### 5. Run Migrations (if using EF Core migrations)
```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 6. Start the Backend
```bash
dotnet run
```
The API will be available at `http://localhost:5000`

---

## Frontend Setup (React)

### 1. Prerequisites
- Node.js 14+ and npm/yarn
- React 18+

### 2. Installation
```bash
cd Frontend
npm install
```

### 3. Required Dependencies
```bash
npm install react redux @reduxjs/toolkit react-redux
npm install axios react-router-dom
npm install tailwindcss postcss autoprefixer
```

### 4. Redux Store Configuration
- Located in `/src/redux/store.js`
- Import in main App.js:
```jsx
import { Provider } from 'react-redux';
import store from './redux/store';

<Provider store={store}>
  <App />
</Provider>
```

### 5. Start Frontend Development Server
```bash
npm start
```
The React app will be available at `http://localhost:3000`

### 6. Build for Production
```bash
npm run build
```

---

## API Endpoints

### Clients
- `GET /api/orders/clients` - Get all clients
- `GET /api/orders/clients/{id}` - Get client by ID

### Items
- `GET /api/orders/items` - Get all items

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/{id}` - Update order
- `DELETE /api/orders/{id}` - Delete order

---

## Features Implemented

### Backend
✅ N-Tier layered architecture
✅ Entity Framework Core ORM
✅ SQL Server database
✅ RESTful API endpoints
✅ Business logic for order calculations
✅ Repository pattern for data access
✅ Dependency injection

### Frontend
✅ React functional components with hooks
✅ Redux for state management
✅ Customer dropdown with auto-fill address
✅ Item selection with dual dropdown (code/description)
✅ Automatic calculation of order amounts
✅ Multiple items support
✅ Order summary display
✅ Responsive design with Tailwind CSS

### Database
✅ Client master data
✅ Item master data
✅ Order header and detail tables
✅ Sample data pre-populated

---

## Calculation Logic

For each order item:
- **Excl Amount** = Quantity × Price
- **Tax Amount** = Excl Amount × Tax Rate / 100
- **Incl Amount** = Excl Amount + Tax Amount

Order totals:
- **Total Excl** = Sum of all line Excl Amounts
- **Total Tax** = Sum of all line Tax Amounts
- **Total Incl** = Total Excl + Total Tax

---

## Next Steps

1. **Print Functionality**: Add reporting tool (e.g., Crystal Reports, SSRS)
2. **Edit Orders**: Implement order editing feature
3. **User Authentication**: Add login/security
4. **Email**: Implement order email functionality
5. **Dashboard**: Create orders dashboard/listing page
