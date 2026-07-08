import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders, selectOrders, selectLoading } from '../redux/slices/orderSlice';
import OrdersTable from '../components/OrdersTable';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders);
  const loading = useSelector(selectLoading);
  const hasOrders = orders.length > 0;

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleAddNew = () => {
    navigate('/sales-order');
  };

  const handleRowDoubleClick = (orderId, autoPrint = false) => {
    navigate(`/sales-order/${orderId}${autoPrint ? '?print=true' : ''}`);
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Home</h1>
      </div>

      <div className="actions-section">
        <button className="add-new-button" onClick={handleAddNew}>
          ➕ Add New
        </button>
      </div>

      <div className="orders-section">
        <OrdersTable orders={orders} onRowDoubleClick={handleRowDoubleClick} />
      </div>
    </div>
  );
};

export default Home;
