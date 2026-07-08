import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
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
import Toast from '../components/Toast';
import OrderPrintTemplate from '../components/OrderPrintTemplate';
import { buildSelectedClient } from './salesOrderUtils';
import '../styles/SalesOrder.css';
import '../styles/Toast.css';
import '../styles/Print.css';

const SalesOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId } = useParams();
  const clients = useSelector(selectClients);
  const items = useSelector(selectItems);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const hasClients = clients.length > 0;
  const hasItems = items.length > 0;

  const [selectedClient, setSelectedClient] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [invoiceNo, setInvoiceNo] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [referenceNo, setReferenceNo] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('Pending');
  const [isEditMode, setIsEditMode] = useState(false);
  const [editOrderId, setEditOrderId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    if (!hasClients) {
      dispatch(fetchClients());
    }

    if (!hasItems) {
      dispatch(fetchItems());
    }

    if (orderId) {
      setIsEditMode(true);
      setEditOrderId(parseInt(orderId));
      fetchOrderData(orderId);
    } else {
      const timestamp = Date.now();
      setInvoiceNo(`INV-${new Date().getFullYear()}-${String(timestamp).slice(-4)}`);
    }
  }, [dispatch, orderId, hasClients, hasItems]);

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
        setSelectedClient(buildSelectedClient(order, clients));

        // Transform order items with calculated amounts
        const items = (order.orderItems || []).map((oi, index) => ({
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

        // Auto-print if query param is present
        const searchParams = new URLSearchParams(location.search);
        if (searchParams.get('print') === 'true') {
          setTimeout(() => window.print(), 500); // small delay to allow render
        }
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      setToast({ show: true, message: 'Error loading order data', type: 'error' });
    }
  };

  const handleClientSelect = (clientId) => {
    const client = clients.find((c) => c.clientId === clientId);
    if (client) {
      setSelectedClient({
        clientId: client.clientId,
        clientName: client.clientName || '',
        address1: client.address1 || '',
        address2: client.address2 || '',
        address3: client.address3 || '',
        suburb: client.suburb || '',
        state: client.state || '',
        postCode: client.postCode || '',
      });
    } else {
      setSelectedClient({
        clientId: clientId,
        clientName: '',
        address1: '',
        address2: '',
        address3: '',
        suburb: '',
        state: '',
        postCode: '',
      });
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
      setToast({ show: true, message: 'Please select a customer and add at least one item', type: 'error' });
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
        setToast({ show: true, message: isEditMode ? 'Order updated successfully!' : 'Order saved successfully!', type: 'success' });
        if (!isEditMode) {
          const savedOrder = await response.json();
          setTimeout(() => navigate(`/sales-order/${savedOrder.orderId}`), 1500);
        }
      } else {
        const errBody = await response.json().catch(() => null);
        const errMsg = errBody?.message || `Server error ${response.status}`;
        console.error('Save order error:', errBody);
        setToast({ show: true, message: 'Error saving order: ' + errMsg, type: 'error' });
      }
    } catch (error) {
      console.error('Error:', error);
      setToast({ show: true, message: 'Error saving order: ' + error.message, type: 'error' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="sales-order-container">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })} 
        />
      )}
      {error && <div className="error-banner">Error loading customers: {error}</div>}
      <div className="header">
        <h1>Sales Order {isEditMode ? '(Edit Mode)' : ''}</h1>
        <div className="header-actions">
          {isEditMode && (
            <button className="print-button" onClick={handlePrint} style={{ background: '#4b5563', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>
              🖨️ Print
            </button>
          )}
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

      <div className="print-template-container">
        <OrderPrintTemplate 
          invoiceNo={invoiceNo}
          invoiceDate={invoiceDate}
          referenceNo={referenceNo}
          selectedClient={selectedClient}
          orderItems={orderItems}
          totals={totals}
          status={status}
        />
      </div>
    </div>
  );
};

export default SalesOrder;
