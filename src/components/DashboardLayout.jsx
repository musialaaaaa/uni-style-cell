import React, { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, Badge, Button } from 'antd';
import {
  DashboardOutlined,
  ShoppingOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  BarChartOutlined,
  SettingOutlined,
  BellOutlined,
  SearchOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  UserSwitchOutlined,
  FileTextOutlined,
  TagsOutlined,
  GiftOutlined,
  DollarOutlined
} from '@ant-design/icons';
import './DashboardLayout.css';

const { Header, Sider, Content } = Layout;

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: 'products',
      icon: <ShoppingOutlined />,
      label: 'Products',
      children: [
        {
          key: 'all-products',
          label: 'All Products',
        },
        {
          key: 'add-product',
          label: 'Add Product',
        },
        {
          key: 'categories',
          label: 'Categories',
        },
      ],
    },
    {
      key: 'orders',
      icon: <ShoppingCartOutlined />,
      label: 'Orders',
      children: [
        {
          key: 'all-orders',
          label: 'All Orders',
        },
        {
          key: 'pending-orders',
          label: 'Pending Orders',
        },
        {
          key: 'completed-orders',
          label: 'Completed Orders',
        },
      ],
    },
    {
      key: 'customers',
      icon: <UserOutlined />,
      label: 'Customers',
    },
    {
      key: 'analytics',
      icon: <BarChartOutlined />,
      label: 'Analytics',
    },
    {
      key: 'marketing',
      icon: <GiftOutlined />,
      label: 'Marketing',
      children: [
        {
          key: 'coupons',
          label: 'Coupons',
        },
        {
          key: 'campaigns',
          label: 'Campaigns',
        },
      ],
    },
    {
      key: 'reports',
      icon: <FileTextOutlined />,
      label: 'Reports',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
    },
  ];

  return (
    <Layout className="dashboard-layout">
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        className="dashboard-sidebar"
        width={280}
      >
        <div className="logo">
          {collapsed ? (
            <div className="logo-icon">U</div>
          ) : (
            <div className="logo-text">
              <span className="logo-primary">Uni</span>
              <span className="logo-secondary">Style</span>
            </div>
          )}
        </div>
        
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
          defaultOpenKeys={['dashboard']}
          items={menuItems}
          className="dashboard-menu"
        />
      </Sider>
      
      <Layout>
        <Header className="dashboard-header">
          <div className="header-left">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="collapse-btn"
            />
            <div className="search-bar">
              <SearchOutlined className="search-icon" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="search-input"
              />
            </div>
          </div>
          
          <div className="header-right">
            <Badge count={5} className="notification-badge">
              <Button type="text" icon={<BellOutlined />} className="header-btn" />
            </Badge>
            
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              arrow
            >
              <div className="user-profile">
                <Avatar 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                  className="user-avatar"
                />
                <div className="user-info">
                  <div className="user-name">Admin User</div>
                  <div className="user-role">Administrator</div>
                </div>
              </div>
            </Dropdown>
          </div>
        </Header>
        
        <Content className="dashboard-content">
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout; 