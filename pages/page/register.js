"use client";

import React, { useState } from 'react';
import { Typography, Row, Col, Card, Descriptions } from 'antd';
import { useRouter } from 'next/navigation';
import LayoutApp from '../components/layoutApp';
import RegisterForm from '../components/registerForm';

const { Title } = Typography;

export default function Register() {
  const [submittedData, setSubmittedData] = useState(null);
  const router = useRouter();

  const handleFormSubmit = (values) => {
    const formattedValues = {
      ...values,
      birthDate: values.birthDate ? values.birthDate.toISOString().slice(0, 10) : null,
    };

    const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');

    const updatedStudents = [...existingStudents, formattedValues];

    localStorage.setItem('students', JSON.stringify(updatedStudents));

    router.push('/page/students');
    setSubmittedData(formattedValues);
    console.log('Submitted values:', formattedValues);
  };

  return (
    <LayoutApp>
      <Title level={2}>Student Registration</Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Registration Form">
            <RegisterForm onFinish={handleFormSubmit} />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Preview Submitted Data" bordered>
            {submittedData ? (
              <Descriptions column={1}>
                <Descriptions.Item label="Full Name">
                  {submittedData.fullName}
                </Descriptions.Item>
                <Descriptions.Item label="Class">
                  {submittedData.class}
                </Descriptions.Item>
                <Descriptions.Item label="Extracurricular">
                  {submittedData.extracurricular}
                </Descriptions.Item>
                <Descriptions.Item label="Birth Date">
                  {submittedData.birthDate}
                </Descriptions.Item>
              </Descriptions>
            ) : (
              <p>No data submitted yet.</p>
            )}
          </Card>
        </Col>
      </Row>
    </LayoutApp>
  );
}