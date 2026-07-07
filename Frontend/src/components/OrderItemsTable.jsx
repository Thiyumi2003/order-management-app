import React, { useState } from 'react';
import OrderItemRow from './OrderItemRow';
import '../styles/OrderItemsTable.css';

const OrderItemsTable = ({
  items,
  availableItems,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    itemId: '',
    quantity: 1,
    taxRate: 0,
    note: '',
  });

  const handleAddClick = () => {
    setShowAddForm(!showAddForm);
  };

  const handleItemSelect = (itemId) => {
    const id = Number(itemId);
    if (!isNaN(id)) {
      const selectedItem = availableItems.find((item) => item.itemId === id);
      if (selectedItem) {
        setNewItem({
          ...newItem,
          itemId: selectedItem.itemId,
        });
      }
    } else {
      setNewItem({ ...newItem, itemId: '' });
    }
  };

  const handleAddItem = () => {
    if (!newItem.itemId || newItem.quantity <= 0 || newItem.taxRate < 0) {
      alert('Please fill all required fields');
      return;
    }

    const selectedItem = availableItems.find((item) => item.itemId === newItem.itemId);
    const exclAmount = newItem.quantity * selectedItem.price;
    const taxAmount = (exclAmount * newItem.taxRate) / 100;
    const inclAmount = exclAmount + taxAmount;

    onAddItem({
      ...newItem,
      price: selectedItem.price,
      description: selectedItem.description,
      itemCode: selectedItem.itemCode,
      exclAmount,
      taxAmount,
      inclAmount,
    });

    setNewItem({
      itemId: '',
      quantity: 0,
      taxRate: 0,
      note: '',
    });
    setShowAddForm(false);
  };

  return (
    <div className="order-items-table">
      <div className="table-header">
        <h3>Order Items</h3>
        <button className="add-item-btn" onClick={handleAddClick}>
          {showAddForm ? '✖ Cancel' : '➕ Add Item'}
        </button>
      </div>

      {showAddForm && (
        <div className="add-item-form">
          <div className="form-row">
            <div className="form-group">
              <label>Item Code:</label>
              <select
                className="form-input"
                value={newItem.itemId}
                onChange={(e) => handleItemSelect(e.target.value)}
              >
                <option value="">Select Item Code</option>
                {availableItems.map((item) => (
                  <option key={item.itemId} value={item.itemId}>
                    {item.itemCode}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Description:</label>
              <select
                className="form-input"
                value={newItem.itemId}
                onChange={(e) => handleItemSelect(e.target.value)}
              >
                <option value="">Select Description</option>
                {availableItems.map((item) => (
                  <option key={item.itemId} value={item.itemId}>
                    {item.description}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Quantity:</label>
              <input
                type="number"
                className="form-input"
                value={newItem.quantity}
                onChange={(e) =>
                  setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 0 })
                }
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Tax Rate (%):</label>
              <input
                type="number"
                className="form-input"
                value={newItem.taxRate}
                onChange={(e) =>
                  setNewItem({ ...newItem, taxRate: parseFloat(e.target.value) || 0 })
                }
                min="0"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label>Note:</label>
              <input
                type="text"
                className="form-input"
                value={newItem.note}
                onChange={(e) => setNewItem({ ...newItem, note: e.target.value })}
              />
            </div>

            <button className="submit-btn" onClick={handleAddItem}>
              Add
            </button>
          </div>
        </div>
      )}

      <table className="items-table">
        <thead>
          <tr>
            <th>Item Code</th>
            <th>Description</th>
            <th>Note</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Tax</th>
            <th>Excl Amount</th>
            <th>Tax Amount</th>
            <th>Incl Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="10" className="empty-message">
                No items added yet
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <OrderItemRow
                key={item.id}
                item={item}
                availableItems={availableItems}
                onRemove={() => onRemoveItem(item.id)}
                onUpdate={(updatedItem) => onUpdateItem(item.id, updatedItem)}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrderItemsTable;
