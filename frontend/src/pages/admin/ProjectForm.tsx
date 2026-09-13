import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Form, Input, Select, Switch, Button, Upload, Row, Col, message } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../../api/endpoints';
import { Shimmer } from '../../components/Skeletons';

const { TextArea } = Input;
const { Option } = Select;

export default function ProjectForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams(); // actually slug
  const isEditing = !!id;
  const queryClient = useQueryClient();
  const [fileList, setFileList] = useState<any[]>([]);

  const { data: project, isLoading: isFetching } = useQuery({
    queryKey: QUERY_KEYS.PROJECT_DETAIL(id!),
    queryFn: async () => {
      if (!isEditing) return null;
      const res = await apiClient.get(API_ENDPOINTS.PROJECTS.DETAIL(id!));
      return res.data;
    },
    enabled: isEditing
  });

  useEffect(() => {
    if (project) {
      form.setFieldsValue({
        name: project.name,
        location: project.location,
        project_type: project.project_type,
        status: project.status,
        description: project.description,
        isPublished: project.is_published,
        key_highlights: project.key_highlights ? project.key_highlights.split(',') : []
      });

      try {
        if (project.images && project.images !== '[]') {
          const imgs = JSON.parse(project.images);
          setFileList(imgs.map((url: string, index: number) => ({
            uid: `-${index}`,
            name: `image-${index}.png`,
            status: 'done',
            url: url,
            response: { url }
          })));
        }
      } catch (e) {}
    } else if (!isEditing) {
      form.setFieldsValue({
        isPublished: true,
        status: 'Ready to Move',
      });
    }
  }, [project, form, isEditing]);

  const saveMutation = useMutation({
    mutationFn: async (values: any) => {
      const payload = {
        name: values.name,
        slug: values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        location: values.location,
        project_type: values.project_type || 'Colony',
        status: values.status || 'Planning',
        description: values.description || '',
        key_highlights: values.key_highlights ? (Array.isArray(values.key_highlights) ? values.key_highlights.join(',') : values.key_highlights) : null,
        images: JSON.stringify(fileList.filter(f => f.status === 'done' && f.response?.url).map(f => f.response.url)),
        is_published: !!values.isPublished
      };

      if (isEditing) {
        const res = await apiClient.put(API_ENDPOINTS.PROJECTS.DETAIL(id!), payload);
        return res.data;
      } else {
        const res = await apiClient.post(API_ENDPOINTS.PROJECTS.LIST, payload);
        return res.data;
      }
    },
    onSuccess: () => {
      message.success(`Project ${isEditing ? 'updated' : 'created'}!`);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_PROJECTS] });
      navigate('/admin/projects');
    },
    onError: (error: any) => {
      message.error(error.response?.data?.detail || 'An error occurred');
    }
  });

  const onFinish = (values: any) => {
    saveMutation.mutate(values);
  };

  if (isFetching) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <Shimmer className="w-8 h-8 rounded-full" />
          <Shimmer className="h-7 w-48" />
        </div>
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i}>
                <Shimmer className="h-3 w-24 mb-2" />
                <Shimmer className="h-10 w-full rounded-lg" />
              </div>
            ))}
          </div>
          <Shimmer className="h-3 w-24 mb-2" />
          <Shimmer className="h-28 w-full rounded-lg" />
          <Shimmer className="h-12 w-40 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-2">
        <Link to="/admin/projects" className="text-slate-400 hover:text-[#0F172A] transition-colors"><ArrowLeftOutlined className="text-lg" /></Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{isEditing ? 'Edit Project' : 'Add New Project'}</h1>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
        <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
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
            <Col span={24} md={12}>
              <Form.Item name="project_type" label={<span className="font-medium text-slate-700">Project Type</span>}>
                <Select size="large" placeholder="Colony">
                  <Option value="Colony">Colony</Option>
                  <Option value="Apartment">Apartment Complex</Option>
                  <Option value="Commercial Plaza">Commercial Plaza</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="description" label={<span className="font-medium text-slate-700">Description</span>}>
            <TextArea rows={5} size="large" />
          </Form.Item>

          <Form.Item name="key_highlights" label={<span className="font-medium text-slate-700">Key Facilities & Highlights</span>}>
            <Select mode="tags" size="large" placeholder="Select or type facilities and press Enter" style={{ width: '100%' }}>
              <Option value="Gated Community">Gated Community</Option>
              <Option value="24/7 Security">24/7 Security</Option>
              <Option value="Wide Internal Roads (40ft)">Wide Internal Roads (40ft)</Option>
              <Option value="Lush Green Parks">Lush Green Parks</Option>
              <Option value="Underground Wiring">Underground Wiring</Option>
              <Option value="Proper Drainage System">Proper Drainage System</Option>
              <Option value="Club House">Club House</Option>
              <Option value="Swimming Pool">Swimming Pool</Option>
              <Option value="Gymnasium">Gymnasium</Option>
              <Option value="Kids Play Area">Kids Play Area</Option>
              <Option value="Commercial Shops Inside">Commercial Shops Inside</Option>
            </Select>
          </Form.Item>

          <Form.Item label={<span className="font-medium text-slate-700">Project Images</span>}>
            <Upload 
              listType="picture-card" 
              fileList={fileList}
              onChange={({ fileList: newFileList }) => setFileList(newFileList)}
              beforeUpload={(file) => {
                const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp';
                if (!isJpgOrPng) {
                  message.error('You can only upload JPG/PNG/WEBP file!');
                }
                const isLt5M = file.size / 1024 / 1024 < 5;
                if (!isLt5M) {
                  message.error('Image must smaller than 5MB!');
                }
                return isJpgOrPng && isLt5M;
              }}
              customRequest={async (options) => {
                const { file, onSuccess, onError, onProgress } = options;
                const formData = new FormData();
                formData.append('file', file as Blob);
                try {
                  const res = await apiClient.post(API_ENDPOINTS.UPLOAD, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: (progressEvent) => {
                      if (progressEvent.total) {
                        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        onProgress?.({ percent });
                      }
                    }
                  });
                  onSuccess?.(res.data);
                } catch (err) {
                  onError?.(err as any);
                  message.error('Failed to upload image');
                }
              }}
              maxCount={5} 
              multiple
            >
              {fileList.length >= 5 ? null : (
                <div><UploadOutlined /><div style={{ marginTop: 8 }}>Upload</div></div>
              )}
            </Upload>
            <div className="mt-2 space-y-1">
              <p className="text-xs font-semibold text-brand-dark">Tips for best quality:</p>
              <ul className="text-xs text-slate-500 list-disc list-inside">
                <li>Use high-resolution horizontal images (e.g., 1920x1080 or 16:9 aspect ratio).</li>
                <li>Ensure good lighting and clear details.</li>
                <li>Maximum file size: 5MB per image.</li>
              </ul>
            </div>
          </Form.Item>

          <div className="flex items-center gap-6 pt-6 border-t border-slate-100">
            <Form.Item name="isPublished" valuePropName="checked" className="mb-0"><Switch /></Form.Item>
            <span className="text-slate-700 font-medium -ml-4">Publish immediately</span>
            <div className="ml-auto flex gap-3">
              <Button size="large" onClick={() => navigate('/admin/projects')}>Cancel</Button>
              <Button type="primary" htmlType="submit" size="large" loading={saveMutation.isPending} className="bg-[#0F172A] hover:!bg-[#0F172A]/90">
                Save Project
              </Button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
