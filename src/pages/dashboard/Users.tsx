// Users Page
import { useEffect, useState } from 'react';
import { Table } from '../../components/dashboard/Table';
import { Loader } from '../../components/common/Loader';
import * as api from '../../services/api';
import type { UserData } from '../../types';
import './Page.css';

export const Users = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await api.getAllUsers();
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (isLoading) {
    return (
      <div className="page-loading">
        <Loader size="large" />
      </div>
    );
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`status-badge status-${value}`}>{value}</span>
      ),
    },
    { key: 'joinDate', label: 'Join Date' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Users</h1>
        <p>Manage all users in the system</p>
      </div>
      <div className="page-content">
        <Table columns={columns} data={users} emptyMessage="No users found" />
      </div>
    </div>
  );
};

