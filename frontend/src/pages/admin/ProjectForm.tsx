import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Form, Input, Select, Switch, Button, Upload, Row, Col, message } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Option } = Select;

export default function ProjectForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  const [loading, setLoading] = useState(false);

  const onFinish = (values: any) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success(`Project ${isEditing ? 'updated' : 'created'}!`);
      navigate('/admin/projects');
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-2">
        <Link to="/admin/projects" className="text-slate-400 hover:text-[#0F172A] transition-colors"><ArrowLeftOutlined className="text-lg" /></Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{isEditing ? 'Edit Project' : 'Add New Project'}</h1>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
        <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false} initialValues={{ isPublished: true, status: 'Ready to Move' }}>
          <Row gutter={24}>
            <Col span={24} md={12}>
              <Form.Item name="name" label={<span className="font-medium text-slate-700">Project Name</span>} rules={[{ required: true }]}>
                <Input size="large" />
              </Form.Item>
            </Col>
            <Col span={24} md={12}>
              <Form.Item name="location" label={<span className="font-medium text-slate-700">Location</span>} rules={[{ required: true }]}>
                <Input size="large" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={24} md={12}>
              <Form.Item name="status" label={<span className="font-medium text-slate-700">Status</span>}>
                <Select size="large">
                  <Option value="Ready to Move">Ready to Move</Option>
                  <Option value="Under Construction">Under Construction</Option>
                  <Option value="Planning">Planning</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="description" label={<span className="font-medium text-slate-700">Description</span>}>
            <TextArea rows={5} size="large" />
          </Form.Item>

          <Form.Item label={<span className="font-medium text-slate-700">Project Images</span>}>
            <Upload listType="picture-card" maxCount={5} multiple>
              <div><UploadOutlined /><div style={{ marginTop: 8 }}>Upload</div></div>
            </Upload>
          </Form.Item>

          <div className="flex items-center gap-6 pt-6 border-t border-slate-100">
            <Form.Item name="isPublished" valuePropName="checked" className="mb-0"><Switch /></Form.Item>
            <span className="text-slate-700 font-medium -ml-4">Publish immediately</span>
            <div className="ml-auto flex gap-3">
              <Button size="large" onClick={() => navigate('/admin/projects')}>Cancel</Button>
              <Button type="primary" htmlType="submit" size="large" loading={loading} className="bg-[#0F172A] hover:!bg-[#0F172A]/90">
                Save Project
              </Button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
