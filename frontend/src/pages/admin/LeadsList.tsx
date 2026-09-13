import { useState } from 'react';
import { Table, Button, Tag, Dropdown, Modal, message } from 'antd';
import type { MenuProps } from 'antd';
import { DeleteOutlined, MoreOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';

interface LeadType {
  key: string;
  id: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  status: 'New' | 'Contacted' | 'Closed';
  date: string;
}

export default function LeadsList() {
  const [data, setData] = useState<LeadType[]>([
    { key: '1', id: 'L-101', name: 'Rahul Sharma', phone: '+91 9876543210', email: 'rahul.s@example.com', interest: 'Modern 3BHK Kothi', status: 'New', date: '2023-11-01' },
    { key: '2', id: 'L-102', name: 'Priya Verma', phone: '+91 8765432109', email: 'priya.v@example.com', interest: '120 Sq.Yd Residential Plot', status: 'Contacted', date: '2023-10-30' },
    { key: '3', id: 'L-103', name: 'Amit Kumar', phone: '+91 7654321098', email: 'amit.k@example.com', interest: 'Commercial Shop Space', status: 'Closed', date: '2023-10-28' },
  ]);

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Delete this lead?',
      content: 'This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        setData(prev => prev.filter(item => item.id !== id));
        message.success('Lead deleted');
      },
    });
  };

  const updateStatus = (id: string, status: 'New' | 'Contacted' | 'Closed') => {
    setData(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    message.success(`Status updated to ${status}`);
  };

  const getActionMenu = (record: LeadType): MenuProps => ({
    items: [
      {
        key: 'contacted',
        icon: <ClockCircleOutlined />,
        label: 'Mark as Contacted',
        onClick: () => updateStatus(record.id, 'Contacted'),
        disabled: record.status === 'Contacted',
      },
      {
        key: 'closed',
        icon: <CheckCircleOutlined />,
        label: 'Mark as Closed',
        onClick: () => updateStatus(record.id, 'Closed'),
        disabled: record.status === 'Closed',
      },
      {
        key: 'delete',
        icon: <DeleteOutlined />,
        label: 'Delete Lead',
        danger: true,
        onClick: () => handleDelete(record.id)
      },
    ],
  });

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name', render: (text: string) => <span className="font-medium text-[#0F172A]">{text}</span> },
    { title: 'Phone', dataIndex: 'phone', key: 'phone' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Interested In', dataIndex: 'interest', key: 'interest' },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    { 
      title: 'Status', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => {
        let color = status === 'New' ? 'blue' : status === 'Contacted' ? 'orange' : 'green';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    { 
      title: 'Action', 
      key: 'action', 
      render: (_: any, record: LeadType) => (
        <Dropdown menu={getActionMenu(record)} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ) 
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads & Inquiries</h1>
          <p className="text-sm text-slate-500 mt-1">Manage inquiries from the consultation popup and property pages.</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <Table columns={columns} dataSource={data} pagination={false} />
      </div>
    </div>
  );
}
