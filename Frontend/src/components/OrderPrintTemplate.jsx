import React from 'react';

const OrderPrintTemplate = ({ 
  invoiceNo, 
  invoiceDate, 
  referenceNo, 
  selectedClient, 
  orderItems, 
  totals,
  status 
}) => {
  if (!selectedClient) return null;

  return (
    <div className="print-template">
      <div className="print-header">
        <div className="company-details">
          <h2>Order Management Corp</h2>
          <p>123 Business Avenue</p>
          <p>Tech City, 10010</p>
          <p>Phone: (555) 123-4567</p>
        </div>
        <div className="invoice-details">
          <h1>SALES ORDER</h1>
          <table>
            <tbody>
              <tr>
                <th>Invoice No:</th>
                <td>{invoiceNo}</td>
              </tr>
              <tr>
                <th>Date:</th>
                <td>{new Date(invoiceDate).toLocaleDateString()}</td>
              </tr>
              <tr>
                <th>Reference:</th>
                <td>{referenceNo || '-'}</td>
              </tr>
              <tr>
                <th>Status:</th>
                <td>{status}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bill-to-section">
        <h3>Bill To:</h3>
        <div className="client-info">
          <p><strong>{selectedClient.clientName}</strong></p>
          {selectedClient.address1 && <p>{selectedClient.address1}</p>}
          {selectedClient.address2 && <p>{selectedClient.address2}</p>}
          {selectedClient.address3 && <p>{selectedClient.address3}</p>}
          <p>
            {selectedClient.suburb && `${selectedClient.suburb}, `}
            {selectedClient.state && `${selectedClient.state} `}
            {selectedClient.postCode}
          </p>
        </div>
      </div>

      <table className="print-items-table">
        <thead>
          <tr>
            <th>Item Code</th>
            <th>Description</th>
            <th className="number-col">Qty</th>
            <th className="number-col">Price</th>
            <th className="number-col">Tax %</th>
            <th className="number-col">Total (Incl)</th>
          </tr>
        </thead>
        <tbody>
          {orderItems.map((item, index) => (
            <tr key={index}>
              <td>{item.itemCode}</td>
              <td>{item.description}</td>
              <td className="number-col">{item.quantity}</td>
              <td className="number-col">${item.price?.toFixed(2)}</td>
              <td className="number-col">{item.taxRate}%</td>
              <td className="number-col">${item.inclAmount?.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="print-totals-section">
        <table className="print-totals-table">
          <tbody>
            <tr>
              <th>Subtotal (Excl):</th>
              <td>${totals?.totalExcl?.toFixed(2) || '0.00'}</td>
            </tr>
            <tr>
              <th>Total Tax:</th>
              <td>${totals?.totalTax?.toFixed(2) || '0.00'}</td>
            </tr>
            <tr className="grand-total">
              <th>Grand Total:</th>
              <td>${totals?.totalIncl?.toFixed(2) || '0.00'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="print-footer">
        <p>Thank you for your business!</p>
        <p>This is a computer-generated document. No signature is required.</p>
      </div>
    </div>
  );
};

export default OrderPrintTemplate;
