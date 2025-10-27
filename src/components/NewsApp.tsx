import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Article { id:number; title:string; imageUrl?:string; summary?:string; url?:string; publishedAt?:string; }

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10')
      .then(res => setArticles(res.data.results || res.data))
      .catch(() => setArticles([]));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>🛰 Tin tức (Bài 3)</h2>
      {articles.map(a => (
        <div key={a.id} style={{ border: '1px solid #ccc', padding: 8, marginBottom: 8 }}>
          {a.url && <a href={a.url} target="_blank" rel="noreferrer">{a.title}</a>}
          <p>{a.summary}</p>
          <small>{a.publishedAt ? new Date(a.publishedAt).toLocaleDateString() : ''}</small>
        </div>
      ))}
    </div>
  );
};

export default NewsApp;
