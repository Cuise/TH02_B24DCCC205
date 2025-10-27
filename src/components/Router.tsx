import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import WeatherApp from './WeatherApp';
import StudentList from './StudentList';
import StudentDetail from './StudentDetail';
import NewsApp from './NewsApp';

const RouterApp: React.FC = () => {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: 12, padding: 12 }}>
        <Link to="/">Thời tiết</Link>
        <Link to="/students">Sinh viên</Link>
        <Link to="/news">Tin tức</Link>
      </nav>
      <Routes>
        <Route path="/" element={<WeatherApp />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/news" element={<NewsApp />} />
      </Routes>
    </BrowserRouter>
  );
};

export default RouterApp;
