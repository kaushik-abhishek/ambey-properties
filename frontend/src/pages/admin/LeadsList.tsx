import { Table, Button, Tag, Dropdown, Modal, message } from 'antd';
import type { MenuProps } from 'antd';
import { DeleteOutlined, MoreOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../../api/endpoints';

export default function LeadsList() {
  const queryClient = useQueryClient();

  const { data: leads = [], isLoading } = useQuery({
    queryKey: [QUERY_KEYS.ADMIN_LEADS],
    queryFn: async () => {
      const response = await apiClient.get(API_ENDPOINTS.LEADS.LIST);
      return response.data;
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(API_ENDPOINTS.LEADS.DETAIL(id)),
    onSuccess: () => {
      message.success('Lead deleted successfully');
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_LEADS] });
    },
    onError: () => {
      message.error('Failed to delete lead');
    }
  });

  const statusMutation = useMutation({
    mutationFn: (data: { id: string, status: string }) =>
      apiClient.put(API_ENDPOINTS.LEADS.DETAIL(data.id), { status: data.status }),
    onSuccess: (_response, variables) => {
      message.success(`Lead marked as ${variables.status}`);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_LEADS] });
    },
    onError: () => {
      message.error('Failed to update lead status');
    }
  });

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Delete this lead?',
      content: 'This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        deleteMutation.mutate(id);
      },
    });
  };

  const updateStatus = (id: string, status: string) => {
    statusMutation.mutate({ id, status });
  };

  const getActionMenu = (record: any): MenuProps => ({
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
    { title: 'Date', dataIndex: 'created_at', key: 'created_at', render: (date: string) => new Date(date).toLocaleDateString() },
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
      render: (_: any, record: any) => (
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
        <Table columns={columns} dataSource={leads} rowKey="id" loading={isLoading} pagination={{ pageSize: 10 }} />
      </div>
    </div>
  );
}
