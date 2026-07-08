# Order Management Application

A web-based order management system for creating and managing sales orders with customer details, order items, automatic totals, and print-ready summaries.

## Features

- Create sales orders with customer selection
- Auto-fill client address details
- Add multiple order items with quantity, price, and tax calculations
- View totals for Excl, Tax, and Incl amounts
- Save orders to the database
- Print an order summary for business use

## Technology Stack

- Backend: ASP.NET Core 7, Entity Framework Core, SQLite
- Frontend: React 18, Redux Toolkit, React Router, Axios
- Database: SQLite with seeded sample clients and items

## Project Structure

- Backend/ – API, services, repositories, and database context
- Frontend/src/ – React pages, components, styles, and services
- screenshots/ – UI screenshots for reference

## Getting Started

### Backend
1. Open a terminal in the Backend folder
2. Run `dotnet restore`
3. Run `dotnet run`

The API will start on the port shown in the terminal, typically http://localhost:5000.

### Frontend
1. Open a terminal in the Frontend folder
2. Run `npm install`
3. Run `npm start`

The frontend will open at http://localhost:3000.

## Screenshots

![Home page](screenshots/home.png)

![Sales order page](screenshots/sales%20order.png)

![Order item editor](screenshots/order%20item.png)

![Edit sales order view](screenshots/edit%20sales%20order.png)

## Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) – setup and troubleshooting instructions

## Notes

- The backend seeds sample clients and items on first run.
- A local SQLite database file is created automatically for the application.
