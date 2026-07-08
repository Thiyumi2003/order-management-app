import React from 'react';
import '../styles/OrdersTable.css';

const OrdersTable = ({ orders, onRowDoubleClick }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().split('T')[0];
  };

  const getStatusBadgeClass = (status) => {
    return `status-badge ${(status || 'pending').toLowerCase()}`;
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
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-message">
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
                <td className="total-incl">{Number(order.totalIncl || 0).toFixed(2)}</td>
                <td className="status">
                  <span className={getStatusBadgeClass(order.status)}>
                    {order.status}
                  </span>
                </td>
                <td className="actions" style={{ textAlign: 'center' }}>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onRowDoubleClick(order.orderId); }}
                    style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onRowDoubleClick(order.orderId, true); }}
                    style={{ background: '#4b5563', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    🖨️ Print
                  </button>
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
