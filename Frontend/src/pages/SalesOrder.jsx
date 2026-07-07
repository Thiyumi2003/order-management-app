import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import {
  fetchClients,
  fetchItems,
  selectClients,
  selectItems,
  selectLoading,
  selectError,
} from '../redux/slices/orderSlice';
import OrderForm from '../components/OrderForm';
import OrderItemsTable from '../components/OrderItemsTable';
import OrderSummary from '../components/OrderSummary';
import '../styles/SalesOrder.css';

const SalesOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orderId } = useParams();
  const clients = useSelector(selectClients);
  const items = useSelector(selectItems);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  const [selectedClient, setSelectedClient] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [invoiceNo, setInvoiceNo] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [referenceNo, setReferenceNo] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('Pending');
  const [isEditMode, setIsEditMode] = useState(false);
  const [editOrderId, setEditOrderId] = useState(null);

  useEffect(() => {
    // Fetch clients and items on component mount
    dispatch(fetchClients());
    dispatch(fetchItems());

    // If orderId exists, fetch the order
    if (orderId) {
      setIsEditMode(true);
      setEditOrderId(parseInt(orderId));
      fetchOrderData(orderId);
    } else {
      // Generate new invoice number for new orders
      const timestamp = Date.now();
      setInvoiceNo(`INV-${new Date().getFullYear()}-${String(timestamp).slice(-4)}`);
    }
  }, [dispatch, orderId]);

  const fetchOrderData = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${id}`);
      if (response.ok) {
        const order = await response.json();
        setInvoiceNo(order.invoiceNo);
        setInvoiceDate(new Date(order.invoiceDate).toISOString().split('T')[0]);
        setReferenceNo(order.referenceNo || '');
        setNote(order.note || '');
        setStatus(order.status || 'Pending');
        setSelectedClient({
          clientId: order.clientId,
          clientName: order.client.clientName,
          address1: order.client.address1,
          address2: order.client.address2,
          address3: order.client.address3,
          suburb: order.client.suburb,
          state: order.client.state,
          postCode: order.client.postCode,
        });
        
        // Transform order items with calculated amounts
        const items = order.orderItems.map((oi, index) => ({
          id: Date.now() + index,
          itemId: oi.itemId,
          quantity: oi.quantity,
          price: oi.price,
          taxRate: oi.taxRate,
          exclAmount: oi.exclAmount,
          taxAmount: oi.taxAmount,
          inclAmount: oi.inclAmount,
          note: oi.note,
          description: oi.description || '',
          itemCode: oi.itemCode || '',
        }));
        setOrderItems(items);
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      alert('Error loading order data');
    }
  };

  const handleClientSelect = (clientId) => {
    const client = clients.find((c) => c.clientId === clientId);
    if (client) {
      setSelectedClient({ ...client });
    }
  };

  const handleSelectedClientChange = (updatedClient) => {
    setSelectedClient(updatedClient);
  };

  const handleAddItem = (newItem) => {
    setOrderItems([...orderItems, { ...newItem, id: Date.now() }]);
  };

  const handleRemoveItem = (itemId) => {
    setOrderItems(orderItems.filter((item) => item.id !== itemId));
  };

  const handleUpdateItem = (itemId, updatedItem) => {
    setOrderItems(
      orderItems.map((item) => (item.id === itemId ? { ...item, ...updatedItem } : item))
    );
  };

  const calculateTotals = () => {
    let totalExcl = 0;
    let totalTax = 0;

    orderItems.forEach((item) => {
      totalExcl += item.exclAmount || 0;
      totalTax += item.taxAmount || 0;
    });

    return {
      totalExcl,
      totalTax,
      totalIncl: totalExcl + totalTax,
    };
  };

  const totals = calculateTotals();

  const handleSaveOrder = async () => {
    if (!selectedClient || orderItems.length === 0) {
      alert('Please select a customer and add at least one item');
      return;
    }

    try {
      const createOrderDto = {
        invoiceNo,
        clientId: selectedClient.clientId,
        invoiceDate: new Date(invoiceDate),
        referenceNo,
        note,
        status,
        orderItems: orderItems.map((item) => ({
          itemId: item.itemId,
          quantity: item.quantity,
          taxRate: item.taxRate,
          note: item.note,
        })),
      };

      let response;
      if (isEditMode && editOrderId) {
        // Update existing order
        response = await fetch(`http://localhost:5000/api/orders/${editOrderId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(createOrderDto),
        });
      } else {
        // Create new order
        response = await fetch('http://localhost:5000/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(createOrderDto),
        });
      }

      if (response.ok) {
        alert(isEditMode ? 'Order updated successfully!' : 'Order saved successfully!');
        // Navigate back to home
        navigate('/');
      } else {
        alert('Error saving order');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving order: ' + error.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="sales-order-container">
      {error && <div className="error-banner">Error loading customers: {error}</div>}
      <div className="header">
        <h1>Sales Order {isEditMode ? '(Edit Mode)' : ''}</h1>
        <div className="header-actions">
          <button className="cancel-button" onClick={() => navigate('/')}>
            ❌ Cancel
          </button>
          <button className="save-button" onClick={handleSaveOrder}>
            💾 {isEditMode ? 'Update Order' : 'Save Order'}
          </button>
        </div>
      </div>

      <div className="form-section">
        <div className="left-section">
          <OrderForm
            clients={clients}
            selectedClient={selectedClient}
            onClientSelect={handleClientSelect}
            onSelectedClientChange={handleSelectedClientChange}
            invoiceNo={invoiceNo}
            invoiceDate={invoiceDate}
            setInvoiceDate={setInvoiceDate}
            referenceNo={referenceNo}
            setReferenceNo={setReferenceNo}
            note={note}
            setNote={setNote}
            status={status}
            setStatus={setStatus}
            isEditMode={isEditMode}
          />
        </div>
      </div>

      <div className="items-section">
        <OrderItemsTable
          items={orderItems}
          availableItems={items}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onUpdateItem={handleUpdateItem}
        />
      </div>

      <div className="summary-section">
        <OrderSummary totals={totals} />
      </div>
    </div>
  );
};

export default SalesOrder;
