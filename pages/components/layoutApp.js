"use client";

import React, { useState } from 'react';
import { Layout, Menu, Breadcrumb } from 'antd';
import { DashboardOutlined, UserOutlined, FormOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const { Header, Content, Footer, Sider } = Layout;

export default function LayoutApp({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  const getBreadcrumbItems = () => {
    const path = router.pathname;
    let items = [{ title: '' }];
    if (path === '/page/students') {
      items.push({ title: 'Student List' });
    } else if (path === '/page/register') {
      items.push({ title: 'Registration' });
    }
    return items;
  };

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: <Link href="/">Dashboard</Link>,
    },
    {
      key: '/page/students',
      icon: <UserOutlined />,
      label: <Link href="/page/students">Student List</Link>,
    },
    {
      key: '/page/register',
      icon: <FormOutlined />,
      label: <Link href="/page/register">Registration</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: '93vh', width: '95vw' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
        <div className="logo" />
        <Menu theme="dark" defaultSelectedKeys={[router.pathname]} mode="inline" items={menuItems} />
      </Sider>
      <Layout>
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} items={getBreadcrumbItems()} />
          <div style={{ padding: 24, minHeight: 360, background: '#fff' }}>
            {children}
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Student Management Dashboard ©2025 Created by Irene Djaya
        </Footer>
      </Layout>
    </Layout>
  );
};