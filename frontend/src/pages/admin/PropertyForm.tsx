import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Form, Input, InputNumber, Select, Switch, Button, Upload, Row, Col, message } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../../api/endpoints';
import { Shimmer } from '../../components/Skeletons';

const { TextArea } = Input;
const { Option } = Select;

export default function PropertyForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams(); // actually slug
  const isEditing = !!id;
  const queryClient = useQueryClient();
  const [fileList, setFileList] = useState<any[]>([]);

  const { data: property, isLoading: isFetching } = useQuery({
    queryKey: QUERY_KEYS.PROPERTY_DETAIL(id!),
    queryFn: async () => {
      if (!isEditing) return null;
      const res = await apiClient.get(API_ENDPOINTS.PROPERTIES.DETAIL(id!));
      return res.data;
    },
    enabled: isEditing
  });

  useEffect(() => {
    if (property) {
      let areaVal = property.area;
      let unitVal = 'Sq.Yd';
      if (areaVal && typeof areaVal === 'string' && areaVal.includes(' ')) {
        const parts = areaVal.split(' ');
        areaVal = parts[0];
        unitVal = parts.slice(1).join(' ');
      }

      form.setFieldsValue({
        title: property.title,
        type: property.property_type,
        price: property.price,
        location: property.location,
        area: areaVal,
        areaUnit: unitVal,
        status: property.status,
        isPublished: property.is_published,
        description: property.description,
        facing: property.facing,
        road_size: property.road_size,
        key_highlights: property.key_highlights ? property.key_highlights.split(',') : []
      });
      
      try {
        if (property.images && property.images !== '[]') {
          const imgs = JSON.parse(property.images);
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
        status: 'Available',
        isPublished: true,
        areaUnit: 'Sq.Yd'
      });
    }
  }, [property, form, isEditing]);

  const saveMutation = useMutation({
    mutationFn: async (values: any) => {
      const areaString = values.area ? `${values.area} ${values.areaUnit || ''}`.trim() : '0 Sq.Yd';
      
      const payload = {
        title: values.title,
        slug: values.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        property_type: values.type,
        location: values.location,
        price: Number(values.price) || 0,
        area: areaString,
        status: values.status || 'Available',
        facing: values.facing || null,
        road_size: values.road_size || null,
        key_highlights: values.key_highlights ? (Array.isArray(values.key_highlights) ? values.key_highlights.join(',') : values.key_highlights) : null,
        description: values.description || '',
        images: JSON.stringify(fileList.filter(f => f.status === 'done' && f.response?.url).map(f => f.response.url)),
        is_published: !!values.isPublished
      };

      if (isEditing) {
        const res = await apiClient.put(API_ENDPOINTS.PROPERTIES.DETAIL(id!), payload);
        return res.data;
      } else {
        const res = await apiClient.post(API_ENDPOINTS.PROPERTIES.LIST, payload);
        return res.data;
      }
    },
    onSuccess: () => {
      message.success(`Property successfully ${isEditing ? 'updated' : 'created'}!`);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_PROPERTIES] });
      navigate('/admin/properties');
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
            {[...Array(6)].map((_, i) => (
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
        <Link to="/admin/properties" className="text-slate-400 hover:text-[#0F172A] transition-colors">
          <ArrowLeftOutlined className="text-lg" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isEditing ? 'Edit Property' : 'Add New Property'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">Fill in the details to list a property publicly.</p>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
        >
          <Row gutter={24}>
            <Col span={24} md={16}>
              <Form.Item
                name="title"
                label={<span className="font-medium text-slate-700">Property Title</span>}
                rules={[{ required: true, message: 'Please enter a title' }]}
              >
                <Input placeholder="e.g. Modern 3BHK Kothi in Model Town" size="large" />
              </Form.Item>
            </Col>
            
            <Col span={24} md={8}>
              <Form.Item
                name="type"
                label={<span className="font-medium text-slate-700">Property Type</span>}
                rules={[{ required: true, message: 'Please select a type' }]}
              >
                <Select size="large" placeholder="Select Type">
                  <Option value="Plot">Residential Plot</Option>
                  <Option value="House">House / Kothi</Option>
                  <Option value="Commercial">Commercial Property</Option>
                  <Option value="Shop">Shop</Option>
                  <Option value="Agricultural">Agricultural Land</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={24} md={12}>
              <Form.Item
                name="location"
                label={<span className="font-medium text-slate-700">Location / Address</span>}
                rules={[{ required: true, message: 'Please enter location' }]}
              >
                <Input placeholder="e.g. Sector 17, Jagadhri" size="large" />
              </Form.Item>
            </Col>
            
            <Col span={24} md={12}>
              <Form.Item
                name="price"
                label={<span className="font-medium text-slate-700">Price (₹)</span>}
              >
                <InputNumber 
                  className="w-full" 
                  size="large" 
                  placeholder="12000000"
                  formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => value!.replace(/\₹\s?|(,*)/g, '')}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={24} md={8}>
               <Form.Item
                name="area"
                label={<span className="font-medium text-slate-700">Area Value</span>}
              >
                <InputNumber className="w-full" size="large" placeholder="150" />
              </Form.Item>
            </Col>
            <Col span={24} md={8}>
               <Form.Item
                name="areaUnit"
                label={<span className="font-medium text-slate-700">Area Unit</span>}
              >
                <Select size="large">
                  <Option value="Sq.Yd">Sq.Yd</Option>
                  <Option value="Sq.Ft">Sq.Ft</Option>
                  <Option value="Acre">Acre</Option>
                  <Option value="Marla">Marla</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24} md={8}>
              <Form.Item
                name="status"
                label={<span className="font-medium text-slate-700">Availability Status</span>}
              >
                <Select size="large">
                  <Option value="Available">Available</Option>
                  <Option value="Reserved">Reserved</Option>
                  <Option value="Sold">Sold</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={24} md={12}>
              <Form.Item name="facing" label={<span className="font-medium text-slate-700">Facing (Optional)</span>}>
                <Select size="large" placeholder="e.g. East, North-East" allowClear>
                  <Option value="North">North</Option>
                  <Option value="South">South</Option>
                  <Option value="East">East</Option>
                  <Option value="West">West</Option>
                  <Option value="North-East">North-East</Option>
                  <Option value="North-West">North-West</Option>
                  <Option value="South-East">South-East</Option>
                  <Option value="South-West">South-West</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={24} md={12}>
              <Form.Item name="road_size" label={<span className="font-medium text-slate-700">Road Size (Optional)</span>}>
                <Input placeholder="e.g. 30 ft, 45 ft" size="large" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="key_highlights" label={<span className="font-medium text-slate-700">Key Highlights</span>}>
            <Select mode="tags" size="large" placeholder="Select or type highlights and press Enter" style={{ width: '100%' }}>
              <Option value="Gated Community">Gated Community</Option>
              <Option value="24/7 Security">24/7 Security</Option>
              <Option value="Modular Kitchen">Modular Kitchen</Option>
              <Option value="Corner Plot">Corner Plot</Option>
              <Option value="Park Facing">Park Facing</Option>
              <Option value="East Facing">East Facing</Option>
              <Option value="Power Backup">Power Backup</Option>
              <Option value="Club House">Club House</Option>
              <Option value="Swimming Pool">Swimming Pool</Option>
              <Option value="Gymnasium">Gymnasium</Option>
              <Option value="Covered Parking">Covered Parking</Option>
              <Option value="Vastu Compliant">Vastu Compliant</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="description"
            label={<span className="font-medium text-slate-700">Property Description</span>}
          >
            <TextArea rows={5} placeholder="Describe the property features, nearby amenities, etc." size="large" />
          </Form.Item>

          <Form.Item
            label={<span className="font-medium text-slate-700">Property Images</span>}
          >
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
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Upload</div>
                </div>
              )}
            </Upload>
            <div className="mt-2 space-y-1">
              <p className="text-xs font-semibold text-brand-dark">Tips for best quality:</p>
              <ul className="text-xs text-slate-500 list-disc list-inside">
                <li>Use high-resolution horizontal images (e.g., 1920x1080 or 4:3 aspect ratio).</li>
                <li>Ensure good lighting and clear details.</li>
                <li>Maximum file size: 5MB per image.</li>
              </ul>
            </div>
          </Form.Item>

          <div className="flex items-center gap-6 pt-6 border-t border-slate-100">
            <Form.Item name="isPublished" valuePropName="checked" className="mb-0">
              <Switch />
            </Form.Item>
            <span className="text-slate-700 font-medium -ml-4">Publish immediately (visible to public)</span>
            
            <div className="ml-auto flex gap-3">
              <Button size="large" onClick={() => navigate('/admin/properties')}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" size="large" loading={saveMutation.isPending} className="bg-[#0F172A] hover:!bg-[#0F172A]/90">
                {isEditing ? 'Save Changes' : 'Create Property'}
              </Button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
