"use client";

import React from 'react';
import { Typography, Button, Divider } from 'antd';
import Link from 'next/link';
import LayoutApp from './components/layoutApp';

const { Title, Paragraph } = Typography;

export default function Dashboard() {
  return (
    <LayoutApp>
      <Title level={2}>Welcome to the Student Dashboard!</Title>
      <Paragraph>
        Manage student information, view the student list, and register new students.
      </Paragraph>
      <Divider style={{ borderColor: '#ccc', borderWidth: '2px' }}/>
      <Button type="primary" size="large" style={{ marginRight: 8 }}>
        <Link href="/page/students">View Students</Link>
      </Button>
      <Button size="large">
        <Link href="/page/register">Register New Student</Link>
      </Button>
    </LayoutApp>
  );
};