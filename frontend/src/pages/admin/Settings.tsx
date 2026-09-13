import { useState } from 'react';
import { Form, Input, Button, Tabs, message } from 'antd';
import { UserOutlined, LockOutlined, GlobalOutlined } from '@ant-design/icons';

export default function Settings() {
  const [loading, setLoading] = useState(false);

  const onFinish = (values: any) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Settings updated successfully!');
      console.log('Settings:', values);
    }, 1000);
  };

  const items = [
    {
      key: '1',
      label: <span><UserOutlined /> Profile</span>,
      children: (
        <div className="pt-4 max-w-md">
          <Form layout="vertical" onFinish={onFinish} initialValues={{ name: 'Admin User', email: 'admin@ambeyproperties.com' }} requiredMark={false}>
            <Form.Item label={<span className="font-medium text-slate-700">Full Name</span>} name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
              <Input size="large" />
            </Form.Item>
            <Form.Item label={<span className="font-medium text-slate-700">Email Address</span>} name="email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}>
              <Input size="large" />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} size="large" className="bg-[#0F172A] hover:!bg-[#0F172A]/90 mt-2">
              Update Profile
            </Button>
          </Form>
        </div>
      )
    },
    {
      key: '2',
      label: <span><LockOutlined /> Security</span>,
      children: (
        <div className="pt-4 max-w-md">
          <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
            <Form.Item label={<span className="font-medium text-slate-700">Current Password</span>} name="currentPassword" rules={[{ required: true, message: 'Required' }]}>
              <Input.Password size="large" />
            </Form.Item>
            <Form.Item label={<span className="font-medium text-slate-700">New Password</span>} name="newPassword" rules={[{ required: true, message: 'Required' }]}>
              <Input.Password size="large" />
            </Form.Item>
            <Form.Item label={<span className="font-medium text-slate-700">Confirm New Password</span>} name="confirmPassword" rules={[{ required: true, message: 'Required' }]}>
              <Input.Password size="large" />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} size="large" className="bg-[#0F172A] hover:!bg-[#0F172A]/90 mt-2">
              Change Password
            </Button>
          </Form>
        </div>
      )
    },
    {
      key: '3',
      label: <span><GlobalOutlined /> Site Preferences</span>,
      children: (
        <div className="pt-4 max-w-md">
          <Form layout="vertical" onFinish={onFinish} initialValues={{ siteName: 'Ambey Properties', phone: '+91 92556 20008', email: 'info@ambeyproperties.com' }} requiredMark={false}>
            <Form.Item label={<span className="font-medium text-slate-700">Website Name</span>} name="siteName">
              <Input size="large" />
            </Form.Item>
            <Form.Item label={<span className="font-medium text-slate-700">Contact Phone Number</span>} name="phone">
              <Input size="large" />
            </Form.Item>
            <Form.Item label={<span className="font-medium text-slate-700">Contact Email Address</span>} name="email">
              <Input size="large" />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} size="large" className="bg-[#0F172A] hover:!bg-[#0F172A]/90 mt-2">
              Save Preferences
            </Button>
          </Form>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your admin profile and global website preferences.</p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
        <Tabs defaultActiveKey="1" items={items} />
      </div>
    </div>
  );
}
