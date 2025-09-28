import React from 'react';
import { Row, Col, Card, Statistic, Progress, Table, Tag, Avatar, Button } from 'antd';
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  UserOutlined,
  EyeOutlined,
  PlusOutlined
} from '@ant-design/icons';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  // Sample data for charts
  const salesData = [
    { name: 'Jan', sales: 4000, orders: 2400 },
    { name: 'Feb', sales: 3000, orders: 1398 },
    { name: 'Mar', sales: 2000, orders: 9800 },
    { name: 'Apr', sales: 2780, orders: 3908 },
    { name: 'May', sales: 1890, orders: 4800 },
    { name: 'Jun', sales: 2390, orders: 3800 },
    { name: 'Jul', sales: 3490, orders: 4300 },
  ];

  const pieData = [
    { name: 'Electronics', value: 400, color: '#0088FE' },
    { name: 'Clothing', value: 300, color: '#00C49F' },
    { name: 'Books', value: 300, color: '#FFBB28' },
    { name: 'Home', value: 200, color: '#FF8042' },
  ];

  const recentOrders = [
    {
      key: '1',
      order: '#ORD-001',
      customer: 'John Doe',
      product: 'iPhone 13 Pro',
      amount: '$999.00',
      status: 'Completed',
      date: '2024-01-15',
    },
    {
      key: '2',
      order: '#ORD-002',
      customer: 'Jane Smith',
      product: 'MacBook Air',
      amount: '$1,299.00',
      status: 'Pending',
      date: '2024-01-14',
    },
    {
      key: '3',
      order: '#ORD-003',
      customer: 'Mike Johnson',
      product: 'AirPods Pro',
      amount: '$249.00',
      status: 'Processing',
      date: '2024-01-13',
    },
    {
      key: '4',
      order: '#ORD-004',
      customer: 'Sarah Wilson',
      product: 'iPad Air',
      amount: '$599.00',
      status: 'Completed',
      date: '2024-01-12',
    },
  ];

  const orderColumns = [
    {
      title: 'Order ID',
      dataIndex: 'order',
      key: 'order',
      render: (text) => <span className="order-id">{text}</span>,
    },
    {
      title: 'Customer',
      dataIndex: 'customer',
      key: 'customer',
      render: (text) => (
        <div className="customer-cell">
          <Avatar size="small" style={{ backgroundColor: '#87d068' }}>
            {text.charAt(0)}
          </Avatar>
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: 'Product',
      dataIndex: 'product',
      key: 'product',
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (text) => <span className="amount">{text}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'green';
        if (status === 'Pending') color = 'orange';
        if (status === 'Processing') color = 'blue';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Action',
      key: 'action',
      render: () => (
        <Button type="text" icon={<EyeOutlined />} size="small">
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="dashboard-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your store today.</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />}>
          Add Product
        </Button>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[24, 24]} className="stats-row">
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon" style={{ backgroundColor: '#e6f7ff' }}>
                <DollarOutlined style={{ color: '#1890ff' }} />
              </div>
              <div className="stat-info">
                <Statistic
                  title="Total Revenue"
                  value={112893}
                  precision={2}
                  valueStyle={{ color: '#3f8600' }}
                  prefix="$"
                  suffix={<ArrowUpOutlined />}
                />
                <span className="stat-change positive">+12% from last month</span>
              </div>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon" style={{ backgroundColor: '#f6ffed' }}>
                <ShoppingCartOutlined style={{ color: '#52c41a' }} />
              </div>
              <div className="stat-info">
                <Statistic
                  title="Total Orders"
                  value={1128}
                  valueStyle={{ color: '#3f8600' }}
                  suffix={<ArrowUpOutlined />}
                />
                <span className="stat-change positive">+8% from last month</span>
              </div>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon" style={{ backgroundColor: '#fff7e6' }}>
                <UserOutlined style={{ color: '#fa8c16' }} />
              </div>
              <div className="stat-info">
                <Statistic
                  title="Total Customers"
                  value={1128}
                  valueStyle={{ color: '#cf1322' }}
                  suffix={<ArrowDownOutlined />}
                />
                <span className="stat-change negative">-2% from last month</span>
              </div>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon" style={{ backgroundColor: '#fff0f6' }}>
                <EyeOutlined style={{ color: '#eb2f96' }} />
              </div>
              <div className="stat-info">
                <Statistic
                  title="Page Views"
                  value={11280}
                  valueStyle={{ color: '#3f8600' }}
                  suffix={<ArrowUpOutlined />}
                />
                <span className="stat-change positive">+15% from last month</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Charts Row */}
      <Row gutter={[24, 24]} className="charts-row">
        <Col xs={24} lg={16}>
          <Card title="Sales Analytics" className="chart-card">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stackId="1" 
                  stroke="#8884d8" 
                  fill="#8884d8" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="orders" 
                  stackId="1" 
                  stroke="#82ca9d" 
                  fill="#82ca9d" 
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card title="Category Distribution" className="chart-card">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Recent Orders */}
      <Row gutter={[24, 24]} className="orders-row">
        <Col xs={24}>
          <Card 
            title="Recent Orders" 
            extra={<Button type="link">View All</Button>}
            className="orders-card"
          >
            <Table 
              columns={orderColumns} 
              dataSource={recentOrders} 
              pagination={false}
              className="orders-table"
            />
          </Card>
        </Col>
      </Row>

      {/* Progress Section */}
      <Row gutter={[24, 24]} className="progress-row">
        <Col xs={24} md={12}>
          <Card title="Sales Target" className="progress-card">
            <div className="progress-item">
              <div className="progress-header">
                <span>Monthly Goal</span>
                <span>$45,000 / $50,000</span>
              </div>
              <Progress percent={90} strokeColor="#52c41a" />
            </div>
            <div className="progress-item">
              <div className="progress-header">
                <span>Weekly Goal</span>
                <span>$12,000 / $15,000</span>
              </div>
              <Progress percent={80} strokeColor="#1890ff" />
            </div>
          </Card>
        </Col>
        
        <Col xs={24} md={12}>
          <Card title="Customer Satisfaction" className="progress-card">
            <div className="progress-item">
              <div className="progress-header">
                <span>Overall Rating</span>
                <span>4.8 / 5.0</span>
              </div>
              <Progress percent={96} strokeColor="#722ed1" />
            </div>
            <div className="progress-item">
              <div className="progress-header">
                <span>Response Rate</span>
                <span>98%</span>
              </div>
              <Progress percent={98} strokeColor="#13c2c2" />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard; 