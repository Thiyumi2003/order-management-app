import React from 'react';
import '../styles/OrdersTable.css';

const OrdersTable = ({ orders, onRowDoubleClick }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  const getStatusBadgeClass = (status) => {
    return `status-badge ${status.toLowerCase()}`;
  };

  return (
    <div className="orders-table-container">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Invoice No</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total Incl</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-message">
                No orders found. Click "Add New" to create one.
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr
                key={order.orderId}
                onDoubleClick={() => onRowDoubleClick(order.orderId)}
                className="order-row"
              >
                <td className="invoice-no">{order.invoiceNo}</td>
                <td className="customer">{order.client?.clientName || 'Unknown'}</td>
                <td className="date">{formatDate(order.invoiceDate)}</td>
                <td className="total-incl">{order.totalIncl.toFixed(2)}</td>
                <td className="status">
                  <span className={getStatusBadgeClass(order.status)}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
