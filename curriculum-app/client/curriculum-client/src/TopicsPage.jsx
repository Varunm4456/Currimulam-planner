import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function TopicsPage() {
  const [curriculum, setCurriculum] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('curriculum');
    if (stored) {
      setCurriculum(JSON.parse(stored));
    }
  }, []);

  return (
    <div
      style={{
        padding: '2rem',
        fontFamily: 'sans-serif',
        maxWidth: '800px',
        margin: 'auto',
        backgroundColor: '#f4f4f8',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
      }}
    >
      <h2 style={{ textAlign: 'center' }}>📘 4-Week Curriculum Plan</h2>
      {!curriculum ? (
        <p>No curriculum data found.</p>
      ) : (
        Object.entries(curriculum).map(([week, topics]) => (
          <div key={week} style={{ marginBottom: '1.5rem' }}>
            <strong style={{ fontSize: '1.2rem', color: '#333' }}>{week}</strong>
            <ul>
              {topics.map((topic, i) => (
                <li key={i} style={{ margin: '0.5rem 0' }}>
                  <Link
                    to={`/topic/${encodeURIComponent(topic)}`}
                    style={{
                      textDecoration: 'none',
                      color: '#007bff',
                      fontWeight: 'bold',
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {topic}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}

export default TopicsPage;
