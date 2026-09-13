import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Table, Button, Tag, Dropdown, Modal, message } from 'antd';
import type { MenuProps } from 'antd';
import { EditOutlined, DeleteOutlined, MoreOutlined, PlusOutlined, EyeOutlined } from '@ant-design/icons';

interface PropertyType {
  key: string;
  id: string;
  title: string;
  type: string;
  price: string;
  status: string;
  isPublished: boolean;
  dateAdded: string;
}

export default function PropertiesList() {
  const [data, setData] = useState<PropertyType[]>([
    { key: '1', id: '1', title: '120 Sq.Yd Residential Plot', type: 'Plot', price: '₹ 45.00 L', status: 'Available', isPublished: true, dateAdded: '2023-10-25' },
    { key: '2', id: '2', title: 'Modern 3BHK Kothi', type: 'House', price: '₹ 1.20 Cr', status: 'Available', isPublished: true, dateAdded: '2023-10-26' },
    { key: '3', id: '3', title: 'Commercial Shop Space', type: 'Commercial', price: '₹ 85.00 L', status: 'Available', isPublished: false, dateAdded: '2023-10-27' },
    { key: '4', id: '4', title: '200 Sq.Yd Corner Plot', type: 'Plot', price: '₹ 95.00 L', status: 'Reserved', isPublished: true, dateAdded: '2023-10-28' },
  ]);

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this property?',
      content: 'This action cannot be undone.',
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk() {
        setData(prev => prev.filter(item => item.id !== id));
        message.success('Property deleted successfully');
      },
    });
  };

  const togglePublish = (id: string) => {
    setData(prev => prev.map(item => {
      if (item.id === id) {
        const newStatus = !item.isPublished;
        message.success(`Property ${newStatus ? 'published' : 'unpublished'}`);
        return { ...item, isPublished: newStatus };
      }
      return item;
    }));
  };

  const getActionMenu = (record: PropertyType): MenuProps => ({
    items: [
      {
        key: 'view',
        icon: <EyeOutlined />,
        label: <Link to={`/properties/${record.id}`}>View on site</Link>,
      },
      {
        key: 'publish',
        icon: <EyeOutlined />,
        label: record.isPublished ? 'Unpublish' : 'Publish',
        onClick: () => togglePublish(record.id)
      },
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: <Link to={`/admin/properties/${record.id}/edit`}>Edit</Link>,
      },
      {
        key: 'delete',
        icon: <DeleteOutlined />,
        label: 'Delete',
        danger: true,
        onClick: () => handleDelete(record.id)
      },
    ],
  });

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: PropertyType) => (
        <Link to={`/admin/properties/${record.id}/edit`} className="font-medium text-[#0F172A] hover:text-[#C59D5F] transition-colors">
          {text}
        </Link>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = status === 'Available' ? 'green' : status === 'Reserved' ? 'orange' : 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Visibility',
      dataIndex: 'isPublished',
      key: 'isPublished',
      render: (isPublished: boolean) => (
        <Tag color={isPublished ? 'blue' : 'default'}>
          {isPublished ? 'Published' : 'Draft'}
        </Tag>
      ),
    },
    {
      title: 'Date Added',
      dataIndex: 'dateAdded',
      key: 'dateAdded',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: PropertyType) => (
        <Dropdown menu={getActionMenu(record)} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Properties</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your property listings.</p>
        </div>
        <Link to="/admin/properties/new">
          <Button type="primary" icon={<PlusOutlined />} className="bg-[#0F172A] hover:!bg-[#0F172A]/90">
            Add New Property
          </Button>
        </Link>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <Table 
          columns={columns} 
          dataSource={data} 
          pagination={{ pageSize: 10 }}
        />
      </div>
    </div>
  );
}
