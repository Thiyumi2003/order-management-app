# Quick Start Guide - Run the Application

## Prerequisites
- ✅ .NET 6.0 SDK installed
- ✅ Node.js 14+ and npm installed
- ✅ SQL Server installed and running
- ✅ All files created (29 files total)

---

## Step 1: Database Setup (5 minutes)

### 1.1 Open SQL Server Management Studio (SSMS)
- Connect to your SQL Server instance
- Open file: `Backend\Infrastructure\Data\DatabaseScript.sql`
- Execute the entire script
- Verify tables created: Clients, Items, Orders, OrderItems
- Verify sample data inserted (3 clients, 5 items)

### 1.2 Update Backend Connection String
- Open: `appsettings.json` (in Backend/API folder)
- Update connection string with your SQL Server details:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=OrderManagementDB;Trusted_Connection=true;"
  }
}
```

---

## Step 2: Backend Setup (.NET Core) (10 minutes)

### 2.1 Create .NET Project
```bash
cd Backend
dotnet new webapi -n OrderManagement.API
# Copy all created files to this project
```

### 2.2 Restore NuGet Packages
```bash
dotnet restore
```

### 2.3 Run Database Migrations (Optional - if not using direct script)
```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 2.4 Configure Startup (Program.cs)
Ensure these are configured:
```csharp
// DbContext
services.AddDbContext<OrderManagementContext>(options =>
    options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

// Repositories
services.AddScoped<IClientRepository, ClientRepository>();
services.AddScoped<IItemRepository, ItemRepository>();
services.AddScoped<IOrderRepository, OrderRepository>();

// Services
services.AddScoped<IOrderService, OrderService>();

// CORS
services.AddCors(options =>
{
    options.AddPolicy("AllowReact", builder =>
        builder.WithOrigins("http://localhost:3000")
            .AllowAnyMethod()
            .AllowAnyHeader());
});

app.UseCors("AllowReact");
```

### 2.5 Start Backend
```bash
dotnet run
```
✅ API will run on: `http://localhost:5000`

---

## Step 3: Frontend Setup (React) (10 minutes)

### 3.1 Navigate to Frontend Folder
```bash
cd Frontend
```

### 3.2 Install Dependencies
```bash
npm install
```

This will install:
- React 18
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS
- And all dependencies

### 3.3 Verify API Configuration
- Open: `src/services/api.js`
- Verify API_BASE_URL is set to: `http://localhost:5000/api`
- Open: `src/redux/slices/orderSlice.js`
- Verify API_BASE_URL is set to: `http://localhost:5000/api`

### 3.4 Start Frontend Development Server
```bash
npm start
```
✅ React app will run on: `http://localhost:3000`
✅ Browser will auto-open and show the Sales Order page

---

## Step 4: Test the Application (5 minutes)

### 4.1 Sales Order Page Features to Test

1. **Customer Selection**
   - Click "Select Customer" dropdown
   - Should show: John Traders Pvt Ltd, ABC Trading Company, XYZ Enterprises
   - Select one → address fields auto-fill ✅

2. **Add Item**
   - Click "➕ Add Item" button
   - Item Code dropdown → select "ITM001"
   - Description dropdown → select "Blue Pen"
   - Enter Quantity: 5
   - Enter Tax Rate: 15%
   - Click Add ✅

3. **Verify Calculations**
   - Price shown: $50 (from database)
   - Excl Amount: 5 × 50 = $250
   - Tax Amount: 250 × 15 / 100 = $37.50
   - Incl Amount: 250 + 37.50 = $287.50 ✅

4. **Add Multiple Items**
   - Click "➕ Add Item" again
   - Add "ITM002" - A4 Paper
   - Quantity: 2
   - Tax Rate: 10%
   - Verify calculations ✅

5. **Edit Item**
   - Click ✏️ on any item
   - Modify quantity or tax rate
   - Click Save
   - Totals auto-update ✅

6. **Delete Item**
   - Click 🗑️ on any item
   - Item removed from table ✅

7. **Save Order**
   - Click "💾 Save Order" button
   - Order saved to database
   - Success message shown ✅

### 4.2 Verify Database
- Open SSMS
- Query: `SELECT * FROM Orders;`
- Query: `SELECT * FROM OrderItems;`
- New order and items should appear

---

## Common Issues & Solutions

### Issue: Backend won't start
**Solution:**
```bash
# Clear build artifacts
dotnet clean
# Rebuild
dotnet build
# Try again
dotnet run
```

### Issue: Frontend can't connect to API
**Check:**
- Backend is running on http://localhost:5000
- CORS is configured in backend
- API_BASE_URL is correct in frontend
- Network console in browser DevTools shows requests

### Issue: Database connection fails
**Check:**
- SQL Server is running
- Connection string is correct
- Database "OrderManagementDB" exists
- User has proper permissions

### Issue: npm dependencies fail
**Solution:**
```bash
# Clear node_modules
rmdir /s /q node_modules
# Clear npm cache
npm cache clean --force
# Reinstall
npm install
```

---

## API Endpoints Cheat Sheet

```
GET  http://localhost:5000/api/orders/clients         → Get all customers
GET  http://localhost:5000/api/orders/clients/{id}    → Get customer details
GET  http://localhost:5000/api/orders/items           → Get all items
GET  http://localhost:5000/api/orders                 → Get all orders
GET  http://localhost:5000/api/orders/{id}            → Get order details
POST http://localhost:5000/api/orders                 → Create new order
PUT  http://localhost:5000/api/orders/{id}            → Update order
DELETE http://localhost:5000/api/orders/{id}          → Delete order
```

---

## Folder Structure After Setup

```
order-management-app/
├── Backend/
│   ├── API/
│   │   ├── Controllers/
│   │   ├── Models/
│   │   ├── appsettings.json          ← UPDATE CONNECTION STRING HERE
│   │   └── Program.cs                ← CONFIGURE SERVICES HERE
│   ├── Application/
│   ├── Domain/
│   ├── Infrastructure/
│   └── OrderManagement.API.csproj
├── Frontend/
│   ├── node_modules/                 ← Created after npm install
│   ├── src/
│   ├── package.json
│   └── .env                          ← Optional: for environment variables
├── README.md
├── SETUP_GUIDE.md
└── PROJECT_STRUCTURE.md
```

---

## Success Checklist ✅

- [ ] SQL Server database created with sample data
- [ ] .NET backend project created with all files
- [ ] Backend running on http://localhost:5000
- [ ] Frontend npm packages installed
- [ ] Frontend running on http://localhost:3000
- [ ] Can select customer and address auto-fills
- [ ] Can add items and calculations work
- [ ] Can save order to database
- [ ] Database shows new orders and items

---

## Next Steps After Running

1. **Print Feature** - Add PDF/Crystal Reports export
2. **Edit Orders** - Implement order editing
3. **Orders List** - Create orders dashboard
4. **User Auth** - Add login functionality
5. **Notifications** - Add email confirmations

---

**Total Setup Time: ~30 minutes**

✨ Enjoy your Order Management System! ✨
