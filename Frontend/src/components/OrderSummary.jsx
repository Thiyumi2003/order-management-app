import React from 'react';
import '../styles/OrderSummary.css';

const OrderSummary = ({ totals }) => {
  return (
    <div className="order-summary">
      <div className="summary-item">
        <label>Total Excl:</label>
        <span className="amount">{totals.totalExcl.toFixed(2)}</span>
      </div>
      <div className="summary-item">
        <label>Total Tax:</label>
        <span className="amount">{totals.totalTax.toFixed(2)}</span>
      </div>
      <div className="summary-item total">
        <label>Total Incl:</label>
        <span className="amount">{totals.totalIncl.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default OrderSummary;
