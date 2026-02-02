// Orders Page
import { useEffect, useState } from 'react';
import { Table } from '../../components/dashboard/Table';
import { Loader } from '../../components/common/Loader';
import * as api from '../../services/api';
import type { Order } from '../../types';
import './Page.css';

export const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await api.getAllOrders();
        setOrders(data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="page-loading">
        <Loader size="large" />
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'product', label: 'Product' },
    {
      key: 'amount',
      label: 'Amount',
      render: (value: number) => formatCurrency(value),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`status-badge status-${value}`}>{value}</span>
      ),
    },
    { key: 'date', label: 'Date' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Orders</h1>
        <p>View and manage all orders</p>
      </div>
      <div className="page-content">
        <Table columns={columns} data={orders} emptyMessage="No orders found" />
      </div>
    </div>
  );
};

