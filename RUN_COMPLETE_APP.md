# Complete Application - Run Guide

## What's New
✅ Home page as landing screen
✅ Orders listing table
✅ Create new orders
✅ Edit existing orders
✅ Order status tracking
✅ Responsive design
✅ Navigation between pages

---

## Step 1: Database Setup

### 1.1 Add Status Column & Sample Data
```sql
-- Open SSMS
-- Execute: Backend\Infrastructure\Data\AddStatusColumn.sql
```

This script:
- Adds Status column to Orders table
- Inserts 5 sample orders with different statuses
- Sets default status to 'Pending'

---

## Step 2: Backend Setup

### 2.1 Build Backend
```bash
cd Backend
dotnet clean
dotnet build
dotnet restore
```

### 2.2 Update Connection String
Edit `appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=OrderManagementDB;Trusted_Connection=true;"
  }
}
```

### 2.3 Configure Program.cs (Startup)
Ensure these are configured:
```csharp
// Add DbContext
services.AddDbContext<OrderManagementContext>(options =>
    options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

// Add Repositories
services.AddScoped<IClientRepository, ClientRepository>();
services.AddScoped<IItemRepository, ItemRepository>();
services.AddScoped<IOrderRepository, OrderRepository>();

// Add Services
services.AddScoped<IOrderService, OrderService>();

// Add CORS
services.AddCors(options =>
{
    options.AddPolicy("AllowReact", builder =>
        builder.WithOrigins("http://localhost:3000")
            .AllowAnyMethod()
            .AllowAnyHeader());
});

app.UseCors("AllowReact");
```

### 2.4 Run Backend
```bash
dotnet run
```
✅ API runs on: `http://localhost:5000`

---

## Step 3: Frontend Setup

### 3.1 Install Dependencies
```bash
cd Frontend
npm install
```

This installs:
- React & React Router
- Redux Toolkit
- Axios
- Tailwind CSS

### 3.2 Verify API URLs
- `src/services/api.js` - Check `API_BASE_URL = 'http://localhost:5000/api'`
- `src/redux/slices/orderSlice.js` - Check `API_BASE_URL = 'http://localhost:5000/api'`

### 3.3 Run Frontend
```bash
npm start
```
✅ React app runs on: `http://localhost:3000`
✅ Automatically opens browser to Home page

---

## Step 4: Test Complete Flow

### 4.1 Home Page (Landing)
```
Expected:
- Title: "Home"
- "Add New" button (blue)
- Orders table with 5 sample orders
- Columns: Invoice No, Customer, Date, Total Incl, Status
- Status badges: Green (Completed), Orange (Pending)
```

### 4.2 Create New Order
```
1. Click "Add New" button
2. Should navigate to Sales Order page
3. Should be empty (no customer, no items)
4. Header shows: "Sales Order"
5. Button shows: "Save Order"
```

### 4.3 Fill & Save Order
```
1. Select customer "John Traders Pvt Ltd"
   - Address fields auto-fill ✅
2. Click "Add Item"
3. Select item "Blue Pen" (ITM001)
4. Enter Quantity: 5
5. Enter Tax Rate: 15%
6. Click Add
7. Verify calculations:
   - Price: 50
   - Excl Amount: 250
   - Tax Amount: 37.50
   - Incl Amount: 287.50
8. Click "Save Order"
9. Success message shown
10. Redirects to Home page ✅
```

### 4.4 Edit Existing Order
```
1. On Home page, see order: INV-2026-0012
2. Double-click the row
3. Should navigate to Sales Order page with data
4. Header shows: "Sales Order (Edit Mode)"
5. Button shows: "Update Order"
6. Customer dropdown is DISABLED (read-only) ✅
7. Invoice No is read-only ✅
8. Items are shown ✅
9. Modify quantity or tax rate
10. Click "Update Order"
11. Success message shown
12. Redirects to Home page ✅
13. Updated order shows in table ✅
```

### 4.5 Status Update
```
1. Open any order for editing
2. Find "Status" dropdown
3. Change from "Pending" to "Completed"
4. Click "Update Order"
5. Return to Home page
6. Order status badge changed ✅
```

### 4.6 Cancel Navigation
```
1. From Sales Order page
2. Click "❌ Cancel" button
3. Returns to Home page ✅
```

---

## File Structure After Setup

```
order-management-app/
├── Backend/
│   ├── API/
│   ├── Application/
│   ├── Domain/
│   ├── Infrastructure/
│   ├── appsettings.json        ← UPDATE CONNECTION STRING
│   ├── Program.cs              ← CONFIGURE SERVICES
│   └── OrderManagement.API.csproj
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx        ✅ NEW
│   │   │   └── SalesOrder.jsx  ✅ UPDATED
│   │   ├── components/
│   │   │   ├── OrdersTable.jsx ✅ NEW
│   │   │   └── ...
│   │   ├── redux/
│   │   ├── styles/
│   │   ├── App.jsx             ✅ NEW (routing)
│   │   └── index.jsx           ✅ NEW (Redux Provider)
│   ├── node_modules/           ← Created after npm install
│   └── package.json
├── README.md
├── SETUP_GUIDE.md
├── QUICK_START.md
├── PROJECT_STRUCTURE.md
└── HOME_PAGE_SUMMARY.md        ✅ NEW
```

---

## API Endpoints Used

```
GET  http://localhost:5000/api/orders                 → List all orders
GET  http://localhost:5000/api/orders/{id}            → Get order by ID
GET  http://localhost:5000/api/orders/clients         → List customers
GET  http://localhost:5000/api/orders/items           → List items
POST http://localhost:5000/api/orders                 → Create order
PUT  http://localhost:5000/api/orders/{id}            → Update order
```

---

## Troubleshooting

### Issue: Page not loading
**Solution:** 
- Check backend is running: http://localhost:5000/api/orders
- Check frontend is running: http://localhost:3000
- Check browser console for errors (F12)

### Issue: Orders not showing in Home page
**Solution:**
- Run AddStatusColumn.sql script
- Verify backend returns orders: http://localhost:5000/api/orders
- Check Redux state in browser DevTools

### Issue: Double-click not opening order
**Solution:**
- Verify browser console has no JavaScript errors
- Check React Router is working (URL changes?)
- Verify orderId is being passed in URL

### Issue: Edit mode not working
**Solution:**
- Verify customer dropdown is disabled
- Check order data is fetched
- Check browser console for API errors

### Issue: Changes not saving
**Solution:**
- Verify backend is accepting PUT requests
- Check network tab in DevTools for PUT request
- Verify order validation passes

---

## Sample Order Data

After running AddStatusColumn.sql, you'll have:

| Invoice | Customer | Date | Total | Status |
|---------|----------|------|-------|--------|
| INV-2026-0012 | John Traders | 2026-07-07 | 3,050.00 | Completed |
| INV-2026-0009 | John Traders | 2026-07-05 | 12,900.00 | Completed |
| INV-2026-0008 | ABC Trading | 2026-07-04 | 2,750.00 | Pending |
| INV-2026-0007 | John Traders | 2026-07-03 | 8,200.00 | Completed |
| INV-2026-0006 | XYZ Enterprises | 2026-07-02 | 4,100.00 | Completed |

---

## Complete Feature Checklist

- ✅ Home page displays orders
- ✅ "Add New" creates new order
- ✅ Double-click opens order for editing
- ✅ Create new order saves to database
- ✅ Edit existing order updates database
- ✅ Status field tracked and updated
- ✅ Navigation between pages
- ✅ Form validation
- ✅ Auto-calculations
- ✅ Responsive design
- ✅ Error handling
- ✅ Sample data pre-populated

---

## Total Setup Time: ~30 minutes

1. Database: 5 min
2. Backend: 10 min
3. Frontend: 10 min
4. Testing: 5 min

🎉 Ready to use! Start with `npm start` in Frontend folder.
