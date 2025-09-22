"use client";

import React, { useState, useEffect } from 'react';
import { Typography, Alert } from 'antd';
import LayoutApp from '../components/layoutApp';
import StudentTable from '../components/studentTable';

const { Title } = Typography;

export default function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
    setStudents(savedStudents);
  }, []);

  return (
    <LayoutApp>
      <Title level={2}>Student List</Title>
      {students.length > 0 ? (
        <StudentTable students={students} />
      ) : (
        <Alert message="No students found." type="info" />
      )}
    </LayoutApp>
  );
};