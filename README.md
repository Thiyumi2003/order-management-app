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

<table>
  <tr>
    <td align="center">
      <img src="screenshots/home.png" alt="Home page" width="320" /><br />
      <b>Home page</b>
    </td>
    <td align="center">
      <img src="screenshots/sales%20order.png" alt="Sales order page" width="320" /><br />
      <b>Sales order page</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/order%20item.png" alt="Order item editor" width="320" /><br />
      <b>Order item editor</b>
    </td>
    <td align="center">
      <img src="screenshots/edit%20sales%20order.png" alt="Edit sales order view" width="320" /><br />
      <b>Edit sales order view</b>
    </td>
  </tr>
</table>

## Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) – setup and troubleshooting instructions

## Notes

- The backend seeds sample clients and items on first run.
- A local SQLite database file is created automatically for the application.
