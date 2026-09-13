import { Link } from 'react-router-dom';
import { Table, Button, Tag, Dropdown, Modal, message } from 'antd';
import type { MenuProps } from 'antd';
import { EditOutlined, DeleteOutlined, MoreOutlined, PlusOutlined, EyeOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../../api/endpoints';

export default function PropertiesList() {
  const queryClient = useQueryClient();

  const { data: properties = [], isLoading } = useQuery({
    queryKey: [QUERY_KEYS.ADMIN_PROPERTIES],
    queryFn: async () => {
      const response = await apiClient.get(API_ENDPOINTS.PROPERTIES.ADMIN_LIST);
      return response.data;
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (slug: string) => apiClient.delete(API_ENDPOINTS.PROPERTIES.DETAIL(slug)),
    onSuccess: () => {
      message.success('Property deleted successfully');
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_PROPERTIES] });
    },
    onError: () => {
      message.error('Failed to delete property');
    }
  });

  const publishMutation = useMutation({
    mutationFn: (data: { slug: string, is_published: boolean }) => apiClient.put(API_ENDPOINTS.PROPERTIES.DETAIL(data.slug), { is_published: data.is_published }),
    onSuccess: (_response, variables) => {
      message.success(`Property ${variables.is_published ? 'published' : 'unpublished'}`);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_PROPERTIES] });
    }
  });

  const handleDelete = (slug: string) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this property?',
      content: 'This action cannot be undone.',
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk() {
        deleteMutation.mutate(slug);
      },
    });
  };

  const togglePublish = (record: any) => {
    publishMutation.mutate({ slug: record.slug, is_published: !record.is_published });
  };

  const getActionMenu = (record: any): MenuProps => ({
    items: [
      {
        key: 'view',
        icon: <EyeOutlined />,
        label: <Link to={`/properties/${record.slug}`}>View on site</Link>,
      },
      {
        key: 'publish',
        icon: <EyeOutlined />,
        label: record.is_published ? 'Unpublish' : 'Publish',
        onClick: () => togglePublish(record)
      },
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: <Link to={`/admin/properties/${record.slug}/edit`}>Edit</Link>,
      },
      {
        key: 'delete',
        icon: <DeleteOutlined />,
        label: 'Delete',
        danger: true,
        onClick: () => handleDelete(record.slug)
      },
    ],
  });

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: any) => (
        <Link to={`/admin/properties/${record.slug}/edit`} className="font-medium text-[#0F172A] hover:text-[#C59D5F] transition-colors">
          {text}
        </Link>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'property_type',
      key: 'property_type',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `₹ ${price ? price.toLocaleString() : '0'}`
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
      dataIndex: 'is_published',
      key: 'is_published',
      render: (isPublished: boolean) => (
        <Tag color={isPublished ? 'blue' : 'default'}>
          {isPublished ? 'Published' : 'Draft'}
        </Tag>
      ),
    },
    {
      title: 'Date Added',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date: string) => new Date(date).toLocaleDateString()
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: any) => (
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
          dataSource={properties} 
          rowKey="id"
          loading={isLoading}
          pagination={{ pageSize: 10 }}
        />
      </div>
    </div>
  );
}
