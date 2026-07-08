import React, { useState } from 'react';

const OrderItemRow = ({
  item,
  availableItems,
  onRemove,
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(item);

  const handleSave = () => {
    const selectedItem = availableItems.find((i) => i.itemId === editData.itemId);
    const exclAmount = editData.quantity * selectedItem.price;
    const taxAmount = (exclAmount * editData.taxRate) / 100;
    const inclAmount = exclAmount + taxAmount;

    onUpdate({
      ...editData,
      price: selectedItem.price,
      exclAmount,
      taxAmount,
      inclAmount,
    });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <tr className="editing-row">
        <td>
          <select
            value={editData.itemId}
            onChange={(e) => setEditData({ ...editData, itemId: parseInt(e.target.value) })}
            className="input-field"
          >
            {availableItems.map((i) => (
              <option key={i.itemId} value={i.itemId}>
                {i.itemCode}
              </option>
            ))}
          </select>
        </td>
        <td>
          {availableItems.find((i) => i.itemId === editData.itemId)?.description}
        </td>
        <td>
          <input
            type="text"
            value={editData.note}
            onChange={(e) => setEditData({ ...editData, note: e.target.value })}
            className="input-field"
          />
        </td>
        <td>
          <input
            type="number"
            value={editData.quantity}
            onChange={(e) => setEditData({ ...editData, quantity: parseInt(e.target.value) })}
            className="input-field"
            min="1"
          />
        </td>
        <td>{availableItems.find((i) => i.itemId === editData.itemId)?.price}</td>
        <td>
          <input
            type="number"
            value={editData.taxRate}
            onChange={(e) => setEditData({ ...editData, taxRate: parseFloat(e.target.value) })}
            className="input-field"
            min="0"
            step="0.01"
          />
        </td>
        <td>{editData.exclAmount}</td>
        <td>{editData.taxAmount}</td>
        <td>{editData.inclAmount}</td>
        <td>
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
          <button className="cancel-btn" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </td>
      </tr>
    );
  }

  return (
    <tr>
      <td>{item.itemCode}</td>
      <td>{item.description}</td>
      <td>{item.note}</td>
      <td>{item.quantity}</td>
      <td>{item.price}</td>
      <td>{item.taxRate}%</td>
      <td>{(item.exclAmount || 0).toFixed(2)}</td>
      <td>{(item.taxAmount || 0).toFixed(2)}</td>
      <td>{(item.inclAmount || 0).toFixed(2)}</td>
      <td>
        <button className="edit-btn" onClick={() => setIsEditing(true)}>
          ✏️
        </button>
        <button className="delete-btn" onClick={onRemove}>
          🗑️
        </button>
      </td>
    </tr>
  );
};

export default OrderItemRow;
