"use client";

import React from 'react';
import { Form, Input, Select, DatePicker, Radio, Button } from 'antd';

const { Option } = Select;

export default function RegisterForm({ onFinish }) {
  const [form] = Form.useForm();

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={(values) => {
        onFinish(values);
        form.resetFields();
      }}
    >
      <Form.Item
        name="fullName"
        label="Full Name"
        rules={[{ required: true, message: 'Please enter the full name!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="class"
        label="Class"
        rules={[{ required: true, message: 'Please select a class!' }]}
      >
        <Select placeholder="Select a class">
          <Option value="X">X</Option>
          <Option value="XI">XI</Option>
          <Option value="XII">XII</Option>
        </Select>
      </Form.Item>
      <Form.Item
        name="extracurricular"
        label="Extracurricular Activity"
        rules={[{ required: true, message: 'Please select an extracurricular!' }]}
      >
        <Radio.Group>
          <Radio value="Basketball">Basketball</Radio>
          <Radio value="Soccer">Soccer</Radio>
          <Radio value="Chess Club">Chess Club</Radio>
        </Radio.Group>
      </Form.Item>
      <Form.Item
        name="birthDate"
        label="Birth Date"
        rules={[{ required: true, message: 'Please select the birth date!' }]}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Register Student
        </Button>
      </Form.Item>
    </Form>
  );
};