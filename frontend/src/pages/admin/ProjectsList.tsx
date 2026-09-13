import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Table, Button, Tag, Dropdown, Modal, message } from 'antd';
import type { MenuProps } from 'antd';
import { EditOutlined, DeleteOutlined, MoreOutlined, PlusOutlined, EyeOutlined } from '@ant-design/icons';

interface ProjectType {
  key: string;
  id: string;
  name: string;
  location: string;
  status: string;
  isPublished: boolean;
}

export default function ProjectsList() {
  const [data, setData] = useState<ProjectType[]>([
    { key: '1', id: 'ambey-valley', name: 'Ambey Valley', location: 'Sector 17, Jagadhri', status: 'Ready to Move', isPublished: true },
    { key: '2', id: 'green-park-estate', name: 'Green Park Estate', location: 'Model Town, Yamunanagar', status: 'Under Construction', isPublished: true },
  ]);

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Delete this project?',
      content: 'This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        setData(prev => prev.filter(item => item.id !== id));
        message.success('Project deleted');
      },
    });
  };

  const getActionMenu = (record: ProjectType): MenuProps => ({
    items: [
      {
        key: 'view',
        icon: <EyeOutlined />,
        label: <Link to={`/projects/${record.id}`}>View on site</Link>,
      },
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: <Link to={`/admin/projects/${record.id}/edit`}>Edit</Link>,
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
    { title: 'Project Name', dataIndex: 'name', key: 'name', render: (text: string, record: ProjectType) => <Link to={`/admin/projects/${record.id}/edit`} className="font-medium text-[#0F172A]">{text}</Link> },
    { title: 'Location', dataIndex: 'location', key: 'location' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'Visibility', dataIndex: 'isPublished', key: 'isPublished', render: (val: boolean) => <Tag color={val ? 'blue' : 'default'}>{val ? 'Published' : 'Draft'}</Tag> },
    { title: 'Action', key: 'action', render: (_: any, record: ProjectType) => <Dropdown menu={getActionMenu(record)} trigger={['click']}><Button type="text" icon={<MoreOutlined />} /></Dropdown> },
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
        <Table columns={columns} dataSource={data} pagination={false} />
      </div>
    </div>
  );
}
