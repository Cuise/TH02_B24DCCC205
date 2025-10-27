import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

interface Student { id:number; name:string; email:string; phone?:string; website?:string; }

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    if (!id) return;
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => setStudent(res.data));
  }, [id]);

  return (
    <div style={{ padding: 20 }}>
      <h2>📄 Chi tiết sinh viên</h2>
      {student ? (
        <div>
          <p>Họ tên: {student.name}</p>
          <p>Email: {student.email}</p>
          <p>Điện thoại: {student.phone}</p>
          <p>Website: {student.website}</p>
          <Link to="/students">⬅ Quay lại</Link>
        </div>
      ) : <div>Đang tải...</div>}
    </div>
  );
};

export default StudentDetail;
