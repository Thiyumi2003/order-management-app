# Order Management App - Complete Setup Checklist

## Pre-Requisites
- [ ] Windows OS (or Linux/Mac with .NET 6 support)
- [ ] .NET 6.0 SDK or later installed
- [ ] Node.js 14+ and npm installed
- [ ] SQL Server (Express, Developer, or Full) installed and running
- [ ] Visual Studio or VS Code (recommended)
- [ ] Git (optional, for version control)

---

## Phase 1: Database Setup

### Step 1.1: Create Database
- [ ] Open SQL Server Management Studio (SSMS)
- [ ] Connect to your SQL Server instance
- [ ] Verify you can execute SQL scripts

### Step 1.2: Run Initial Database Script
- [ ] Open: `Backend\Infrastructure\Data\DatabaseScript.sql`
- [ ] Execute the script in SSMS
- [ ] Verify tables created:
  - [ ] Clients table (3 sample records)
  - [ ] Items table (5 sample records)
  - [ ] Orders table (empty)
  - [ ] OrderItems table (empty)

### Step 1.3: Add Status Column & Sample Data
- [ ] Open: `Backend\Infrastructure\Data\AddStatusColumn.sql`
- [ ] Execute the script in SSMS
- [ ] Verify:
  - [ ] Status column added to Orders table
  - [ ] 5 sample orders inserted
  - [ ] Orders have status values (Pending/Completed)

### Step 1.4: Verify Database
- [ ] In SSMS, execute:
  ```sql
  SELECT * FROM Clients;        -- Should show 3 records
  SELECT * FROM Items;           -- Should show 5 records
  SELECT * FROM Orders;          -- Should show 5 records
  SELECT * FROM OrderItems;      -- Should show sample items
  ```

---

## Phase 2: Backend Setup

### Step 2.1: Prepare Backend Project
- [ ] Create a new .NET 6.0 Web API project:
  ```bash
  dotnet new webapi -n OrderManagement.API
  ```
- [ ] Copy all C# files from `Backend/` folder to project:
  - [ ] API folder (Controllers, Models)
  - [ ] Application folder (Services, Interfaces)
  - [ ] Domain folder (Entities)
  - [ ] Infrastructure folder (Data, Repositories)

### Step 2.2: Create/Update Configuration Files
- [ ] Copy `OrderManagement.API.csproj` to project root
- [ ] Create `appsettings.json`:
  ```json
  {
    "ConnectionStrings": {
      "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=OrderManagementDB;Trusted_Connection=true;"
    },
    "Logging": {
      "LogLevel": {
        "Default": "Information"
      }
    },
    "AllowedHosts": "*"
  }
  ```
  - [ ] Replace `YOUR_SERVER_NAME` with your SQL Server name
  - [ ] Test connection string

### Step 2.3: Restore NuGet Packages
- [ ] Open terminal in Backend folder
- [ ] Run:
  ```bash
  dotnet restore
  ```
- [ ] Wait for packages to download

### Step 2.4: Build Backend
- [ ] Run:
  ```bash
  dotnet build
  ```
- [ ] Verify: No errors, all packages resolved

### Step 2.5: Update Program.cs
- [ ] Add DbContext configuration
- [ ] Add Repository registrations
- [ ] Add Service registrations
- [ ] Add CORS configuration
- [ ] Add middleware: `app.UseCors("AllowReact")`

### Step 2.6: Start Backend
- [ ] Run:
  ```bash
  dotnet run
  ```
- [ ] Verify output shows: `Now listening on: http://localhost:5000`
- [ ] Test API:
  ```
  GET http://localhost:5000/api/orders/clients
  ```
  Should return array of 3 clients

---

## Phase 3: Frontend Setup

### Step 3.1: Install Dependencies
- [ ] Navigate to Frontend folder:
  ```bash
  cd Frontend
  ```
- [ ] Run:
  ```bash
  npm install
  ```
- [ ] Wait for all packages to install
- [ ] Verify `node_modules` folder created

### Step 3.2: Verify Configuration
- [ ] Check `src/services/api.js`:
  - [ ] API_BASE_URL = `http://localhost:5000/api`
- [ ] Check `src/redux/slices/orderSlice.js`:
  - [ ] API_BASE_URL = `http://localhost:5000/api`

### Step 3.3: Start Frontend
- [ ] Run:
  ```bash
  npm start
  ```
- [ ] Browser should auto-open to `http://localhost:3000`
- [ ] Home page should load with orders table

### Step 3.4: Verify Home Page
- [ ] Check page displays:
  - [ ] Title: "Home"
  - [ ] "Add New" button (blue)
  - [ ] Orders table with 5 rows
  - [ ] Columns: Invoice No, Customer, Date, Total Incl, Status
  - [ ] Status badges show correct colors

---

## Phase 4: Testing & Verification

### Test 4.1: View Orders
- [ ] On Home page, verify 5 sample orders display
- [ ] Check all customer names show correctly
- [ ] Check all amounts display correctly
- [ ] Check status badges have correct colors:
  - [ ] Green = Completed
  - [ ] Orange = Pending

### Test 4.2: Create New Order
- [ ] Click "Add New" button
- [ ] Verify navigate to Sales Order page
- [ ] Header shows "Sales Order"
- [ ] "Save Order" button visible
- [ ] Select customer "John Traders Pvt Ltd"
- [ ] Verify address fields auto-fill
- [ ] Click "Add Item"
- [ ] Select Item Code: "ITM001"
- [ ] Enter Quantity: 5
- [ ] Enter Tax Rate: 15
- [ ] Click Add
- [ ] Verify calculations:
  - [ ] Price: 50.00
  - [ ] Excl Amount: 250.00
  - [ ] Tax Amount: 37.50
  - [ ] Incl Amount: 287.50
- [ ] Click "Save Order"
- [ ] Success message displays
- [ ] Redirects to Home page
- [ ] New order appears in table

### Test 4.3: Edit Existing Order
- [ ] On Home page, double-click first order (INV-2026-0012)
- [ ] Verify navigate to Sales Order page
- [ ] Header shows "Sales Order (Edit Mode)"
- [ ] "Update Order" button visible
- [ ] Customer dropdown DISABLED (read-only)
- [ ] Invoice No field disabled (read-only)
- [ ] Order data shows (items, amounts, status)
- [ ] Change Status from "Completed" to "Pending"
- [ ] Click "Update Order"
- [ ] Success message displays
- [ ] Redirects to Home page
- [ ] Order status changed to "Pending"

### Test 4.4: Cancel Navigation
- [ ] On Sales Order page, click "❌ Cancel"
- [ ] Redirects to Home page
- [ ] No order saved/updated

### Test 4.5: Add Multiple Items
- [ ] Click "Add New"
- [ ] Select customer
- [ ] Add Item 1: ITM001, Qty 5, Tax 15%
- [ ] Add Item 2: ITM002, Qty 2, Tax 10%
- [ ] Verify Order Summary shows:
  - [ ] Total Excl: Sum of both items
  - [ ] Total Tax: Sum of both taxes
  - [ ] Total Incl: Excl + Tax
- [ ] Save order
- [ ] Verify order saved with both items

---

## Phase 5: Production Checklist

### Security
- [ ] Update connection string with proper credentials
- [ ] Remove sample data for production
- [ ] Enable HTTPS for production deployment
- [ ] Configure authentication (future phase)
- [ ] Set up API rate limiting (future phase)

### Performance
- [ ] Database indexes created on frequently searched columns
- [ ] Connection pooling configured
- [ ] Caching implemented (future phase)
- [ ] API response optimization (future phase)

### Monitoring
- [ ] Logging configured
- [ ] Error tracking set up (future phase)
- [ ] Performance monitoring (future phase)
- [ ] Database backups scheduled

### Deployment
- [ ] Build production backend:
  ```bash
  dotnet publish -c Release
  ```
- [ ] Build production frontend:
  ```bash
  npm run build
  ```
- [ ] Deploy backend to server
- [ ] Deploy frontend to web server/CDN
- [ ] Configure production database connection
- [ ] Test all features on production

---

## Troubleshooting

### Backend Won't Start
```bash
# Clear and rebuild
dotnet clean
dotnet restore
dotnet build
dotnet run
```
- [ ] Check SQL Server is running
- [ ] Check connection string is correct
- [ ] Check database exists

### Frontend Can't Connect to API
- [ ] Verify backend is running: http://localhost:5000/api/orders
- [ ] Check browser console for errors (F12)
- [ ] Verify CORS is configured in backend
- [ ] Check API URL is correct in frontend

### Orders Not Showing in Home Page
- [ ] Verify AddStatusColumn.sql was executed
- [ ] Check database has sample orders:
  ```sql
  SELECT * FROM Orders;
  ```
- [ ] Check browser network tab for API response
- [ ] Check Redux DevTools for state

### Double-Click Not Working
- [ ] Check browser console for JavaScript errors
- [ ] Verify React Router routes are configured
- [ ] Test URL changes in address bar
- [ ] Check orderId parameter in URL

### Calculations Not Working
- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Restart frontend: npm start
- [ ] Verify JavaScript in browser console

---

## Files to Verify Exist

### Backend
- [ ] `Backend/API/Controllers/OrdersController.cs`
- [ ] `Backend/API/Models/ClientDto.cs`
- [ ] `Backend/API/Models/ItemDto.cs`
- [ ] `Backend/API/Models/OrderDto.cs`
- [ ] `Backend/API/Models/OrderItemDto.cs`
- [ ] `Backend/Application/Interfaces/IClientRepository.cs`
- [ ] `Backend/Application/Interfaces/IItemRepository.cs`
- [ ] `Backend/Application/Interfaces/IOrderRepository.cs`
- [ ] `Backend/Application/Interfaces/IOrderService.cs`
- [ ] `Backend/Application/Services/OrderService.cs`
- [ ] `Backend/Domain/Entities/Client.cs`
- [ ] `Backend/Domain/Entities/Item.cs`
- [ ] `Backend/Domain/Entities/Order.cs`
- [ ] `Backend/Domain/Entities/OrderItem.cs`
- [ ] `Backend/Infrastructure/Data/OrderManagementContext.cs`
- [ ] `Backend/Infrastructure/Repositories/ClientRepository.cs`
- [ ] `Backend/Infrastructure/Repositories/ItemRepository.cs`
- [ ] `Backend/Infrastructure/Repositories/OrderRepository.cs`

### Frontend
- [ ] `Frontend/src/pages/Home.jsx`
- [ ] `Frontend/src/pages/SalesOrder.jsx`
- [ ] `Frontend/src/components/OrderForm.jsx`
- [ ] `Frontend/src/components/OrderItemsTable.jsx`
- [ ] `Frontend/src/components/OrderItemRow.jsx`
- [ ] `Frontend/src/components/OrderSummary.jsx`
- [ ] `Frontend/src/components/OrdersTable.jsx`
- [ ] `Frontend/src/redux/store.js`
- [ ] `Frontend/src/redux/slices/orderSlice.js`
- [ ] `Frontend/src/services/api.js`
- [ ] `Frontend/src/App.jsx`
- [ ] `Frontend/src/index.jsx`
- [ ] `Frontend/src/styles/App.css`
- [ ] `Frontend/src/styles/Home.css`
- [ ] `Frontend/src/styles/SalesOrder.css`
- [ ] `Frontend/src/styles/OrderItemsTable.css`
- [ ] `Frontend/src/styles/OrderSummary.css`
- [ ] `Frontend/src/styles/OrdersTable.css`

### Database
- [ ] `Backend/Infrastructure/Data/DatabaseScript.sql`
- [ ] `Backend/Infrastructure/Data/AddStatusColumn.sql`

### Documentation
- [ ] `README.md`
- [ ] `SETUP_GUIDE.md`
- [ ] `QUICK_START.md`
- [ ] `PROJECT_STRUCTURE.md`
- [ ] `HOME_PAGE_SUMMARY.md`
- [ ] `RUN_COMPLETE_APP.md`
- [ ] `SETUP_CHECKLIST.md` (this file)

---

## Success Indicators

✅ All items in checklist completed = Application Ready!

Verify:
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Home page displays 5 sample orders
- [ ] Can create new order and it saves
- [ ] Can edit existing order and changes save
- [ ] Double-click opens order for editing
- [ ] Status updates properly
- [ ] Calculations are automatic and correct
- [ ] Navigation between pages works
- [ ] No console errors in browser
- [ ] No errors in backend logs

---

## Next Steps

After successful setup, consider implementing:

### Phase 3: Advanced Features
1. Print/Export functionality
2. Search & Filter orders
3. Pagination for large lists
4. Bulk operations
5. Order history/timeline

### Phase 4: User Management
1. User authentication
2. User roles & permissions
3. Audit logging
4. Activity tracking

### Phase 5: Analytics
1. Dashboard with KPIs
2. Order statistics
3. Revenue reports
4. Customer analytics

### Phase 6: Integration
1. Email notifications
2. Payment gateway integration
3. Inventory management
4. Accounting system integration

---

**Total Setup Time: 30-45 minutes**

Good luck! 🚀
