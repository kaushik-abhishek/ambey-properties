import { Link } from 'react-router-dom';
import { Table, Button, Tag, Dropdown, Modal, message } from 'antd';
import type { MenuProps } from 'antd';
import { EditOutlined, DeleteOutlined, MoreOutlined, PlusOutlined, EyeOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../../api/endpoints';

export default function ProjectsList() {
  const queryClient = useQueryClient();

  const { data: projects = [], isLoading } = useQuery({
    queryKey: [QUERY_KEYS.ADMIN_PROJECTS],
    queryFn: async () => {
      const response = await apiClient.get(API_ENDPOINTS.PROJECTS.ADMIN_LIST);
      return response.data;
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (slug: string) => apiClient.delete(API_ENDPOINTS.PROJECTS.DETAIL(slug)),
    onSuccess: () => {
      message.success('Project deleted successfully');
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_PROJECTS] });
    },
    onError: () => {
      message.error('Failed to delete project');
    }
  });

  const publishMutation = useMutation({
    mutationFn: (data: { slug: string, is_published: boolean }) => apiClient.put(API_ENDPOINTS.PROJECTS.DETAIL(data.slug), { is_published: data.is_published }),
    onSuccess: (_response, variables) => {
      message.success(`Project ${variables.is_published ? 'published' : 'unpublished'}`);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_PROJECTS] });
    }
  });

  const handleDelete = (slug: string) => {
    Modal.confirm({
      title: 'Delete this project?',
      content: 'This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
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
        label: <Link to={`/projects/${record.slug}`}>View on site</Link>,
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
        label: <Link to={`/admin/projects/${record.slug}/edit`}>Edit</Link>,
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
    { title: 'Project Name', dataIndex: 'name', key: 'name', render: (text: string, record: any) => <Link to={`/admin/projects/${record.slug}/edit`} className="font-medium text-[#0F172A] hover:text-[#C59D5F] transition-colors">{text}</Link> },
    { title: 'Location', dataIndex: 'location', key: 'location' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'Visibility', dataIndex: 'is_published', key: 'is_published', render: (val: boolean) => <Tag color={val ? 'blue' : 'default'}>{val ? 'Published' : 'Draft'}</Tag> },
    { title: 'Action', key: 'action', render: (_: any, record: any) => <Dropdown menu={getActionMenu(record)} trigger={['click']}><Button type="text" icon={<MoreOutlined />} /></Dropdown> },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your colonies and developments.</p>
        </div>
        <Link to="/admin/projects/new">
          <Button type="primary" icon={<PlusOutlined />} className="bg-[#0F172A] hover:!bg-[#0F172A]/90">
            Add New Project
          </Button>
        </Link>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <Table columns={columns} dataSource={projects} rowKey="id" loading={isLoading} pagination={{ pageSize: 10 }} />
      </div>
    </div>
  );
}
