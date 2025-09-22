"use client";

import React from 'react';
import { Table } from 'antd';

const columns = [
  {
    title: 'Full Name',
    dataIndex: 'fullName',
    key: 'fullName',
  },
  {
    title: 'Class',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Extracurricular',
    dataIndex: 'extracurricular',
    key: 'extracurricular',
  },
  {
    title: 'Birth Date',
    dataIndex: 'birthDate',
    key: 'birthDate',
  },
];

export default function StudentTable({ students }) {
  return (
    <Table
      columns={columns}
      dataSource={students.map((s, i) => ({ ...s, key: i }))}
      pagination={{ pageSize: 10 }}
    />
  );
};