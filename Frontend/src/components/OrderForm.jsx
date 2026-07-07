import React from 'react';

const OrderForm = ({
  clients,
  selectedClient,
  onClientSelect,
  onSelectedClientChange,
  invoiceNo,
  invoiceDate,
  setInvoiceDate,
  referenceNo,
  setReferenceNo,
  note,
  setNote,
  status,
  setStatus,
  isEditMode,
}) => {
  const handleClientChange = (e) => {
    const clientId = parseInt(e.target.value);
    onClientSelect(clientId);
  };

  const handleAddressChange = (field) => (e) => {
    onSelectedClientChange({
      ...selectedClient,
      [field]: e.target.value,
    });
  };

  return (
    <div className="order-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="customer-name">Customer Name:</label>
          <select
            id="customer-name"
            className="form-input dropdown"
            value={selectedClient?.clientId || ''}
            onChange={handleClientChange}
            disabled={isEditMode}
          >
            <option value="">Select Customer</option>
            {clients.map((client) => (
              <option key={client.clientId} value={client.clientId}>
                {client.clientName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="invoice-no">Invoice No.</label>
          <input
            id="invoice-no"
            type="text"
            className="form-input"
            value={invoiceNo}
            disabled
          />
        </div>
      </div>

      <div className="address-section">
        <div className="address-group">
          <label>Address 1:</label>
          <input
            type="text"
            className="form-input"
            value={selectedClient?.address1 || ''}
            onChange={handleAddressChange('address1')}
          />
        </div>

        <div className="address-group">
          <label>Address 2:</label>
          <input
            type="text"
            className="form-input"
            value={selectedClient?.address2 || ''}
            onChange={handleAddressChange('address2')}
          />
        </div>

        <div className="address-group">
          <label>Address 3:</label>
          <input
            type="text"
            className="form-input"
            value={selectedClient?.address3 || ''}
            onChange={handleAddressChange('address3')}
          />
        </div>

        <div className="address-group">
          <label>Suburb:</label>
          <input
            type="text"
            className="form-input"
            value={selectedClient?.suburb || ''}
            onChange={handleAddressChange('suburb')}
          />
        </div>

        <div className="address-group">
          <label>State:</label>
          <input
            type="text"
            className="form-input"
            value={selectedClient?.state || ''}
            onChange={handleAddressChange('state')}
          />
        </div>

        <div className="address-group">
          <label>Post Code:</label>
          <input
            type="text"
            className="form-input"
            value={selectedClient?.postCode || ''}
            onChange={handleAddressChange('postCode')}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="invoice-date">Invoice Date:</label>
          <input
            id="invoice-date"
            type="date"
            className="form-input"
            value={invoiceDate}
            onChange={(e) => setInvoiceDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="reference-no">Reference no:</label>
          <input
            id="reference-no"
            type="text"
            className="form-input"
            value={referenceNo}
            onChange={(e) => setReferenceNo(e.target.value)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            className="form-input dropdown"
            value={status || 'Pending'}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="form-group full-width">
        <label htmlFor="note">Note:</label>
        <textarea
          id="note"
          className="form-input textarea"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Enter order notes"
          rows="4"
        />
      </div>
    </div>
  );
};

export default OrderForm;
