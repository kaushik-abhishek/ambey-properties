import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Form, Input, InputNumber, Select, Switch, Button, Upload, Row, Col, message } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Option } = Select;

export default function PropertyForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  const [loading, setLoading] = useState(false);

  // Mock initial data if editing
  const initialValues = isEditing ? {
    title: 'Modern 3BHK Kothi',
    type: 'House',
    price: 12000000,
    priceDisplay: '₹ 1.20 Cr',
    location: 'Model Town, Yamunanagar',
    area: '150',
    areaUnit: 'Sq.Yd',
    status: 'Available',
    isPublished: true,
    description: 'A beautiful, newly constructed 3BHK Kothi...'
  } : {
    status: 'Available',
    isPublished: true,
    areaUnit: 'Sq.Yd'
  };

  const onFinish = (values: any) => {
    setLoading(true);
    console.log('Form values:', values);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      message.success(`Property successfully ${isEditing ? 'updated' : 'created'}!`);
      navigate('/admin/properties');
    }, 1000);
  };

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
          initialValues={initialValues}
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
            
            <Col span={24} md={6}>
              <Form.Item
                name="price"
                label={<span className="font-medium text-slate-700">Price (Numeric)</span>}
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

            <Col span={24} md={6}>
              <Form.Item
                name="priceDisplay"
                label={<span className="font-medium text-slate-700">Price (Display Text)</span>}
                rules={[{ required: true, message: 'Please enter display price' }]}
              >
                <Input placeholder="e.g. ₹ 1.20 Cr" size="large" />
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

          <Form.Item
            name="description"
            label={<span className="font-medium text-slate-700">Property Description</span>}
          >
            <TextArea rows={5} placeholder="Describe the property features, nearby amenities, etc." size="large" />
          </Form.Item>

          <Form.Item
            label={<span className="font-medium text-slate-700">Property Images</span>}
          >
            <Upload listType="picture-card" maxCount={5} multiple>
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>Upload</div>
              </div>
            </Upload>
            <p className="text-xs text-slate-400 mt-2">Upload up to 5 images. (Image upload will be fully functional after backend integration)</p>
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
              <Button type="primary" htmlType="submit" size="large" loading={loading} className="bg-[#0F172A] hover:!bg-[#0F172A]/90">
                {isEditing ? 'Save Changes' : 'Create Property'}
              </Button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
