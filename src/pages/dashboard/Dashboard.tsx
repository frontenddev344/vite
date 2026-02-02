// Dashboard Page
import { useEffect, useState } from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { Table } from '../../components/dashboard/Table';
import { Loader } from '../../components/common/Loader';
import * as api from '../../services/api';
import type { Order } from '../../types';
import './Dashboard.css';

export const Dashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    totalUsers: 0,
    pendingOrders: 0,
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, ordersData] = await Promise.all([
          api.getDashboardStats(),
          api.getLatestOrders(5),
        ]);
        setStats(statsData);
        setOrders(ordersData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="dashboard-loading">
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

  const orderColumns = [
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
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening with your business today.</p>
      </div>

      <div className="dashboard-stats">
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          icon="🛒"
          trend="up"
          trendValue="12%"
        />
        <StatCard
          title="Revenue"
          value={formatCurrency(stats.revenue)}
          icon="💰"
          trend="up"
          trendValue="8%"
        />
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon="👥"
          trend="up"
          trendValue="5%"
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          icon="⏳"
          trend="down"
          trendValue="3%"
        />
      </div>

      <div className="dashboard-section">
        <h2>Latest Orders</h2>
        <Table columns={orderColumns} data={orders} emptyMessage="No orders found" />
      </div>
    </div>
  );
};

