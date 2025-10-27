import React, { useState } from 'react';
import axios from 'axios';

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState('Hanoi');
  const [weather, setWeather] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
      setWeather(res.data);
    } catch (e:any) {
      setError('Không thể lấy dữ liệu thời tiết.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🌤 Ứng dụng Thời tiết (Bài 1)</h2>
      <div style={{ marginBottom: 12 }}>
        <input value={city} onChange={e => setCity(e.target.value)} placeholder="Tên thành phố" />
        <button onClick={getWeather} style={{ marginLeft: 8 }}>Xem</button>
      </div>
      {loading && <div>Đang tải...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {weather && (
        <div style={{ marginTop: 12 }}>
          <h3>Thành phố: {city}</h3>
          <p>Nhiệt độ: {weather.current_condition?.[0]?.temp_C} °C</p>
          <p>Tình trạng: {weather.current_condition?.[0]?.weatherDesc?.[0]?.value}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
