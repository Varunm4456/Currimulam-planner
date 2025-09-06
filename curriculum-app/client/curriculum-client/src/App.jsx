import React, { useState } from 'react';
import axios from 'axios';
import StudentForm from './StudentForm';
import LoadingOverlay from './assets/LoadingOverlay';

function HomePage() {
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/generate-curriculum', {
        course: formData.course,
      });

      const curriculum = res.data.curriculum;

      localStorage.setItem('curriculum', JSON.stringify(curriculum));

      window.open('/topics', '_blank');

      const subjectList = curriculum
        ? Object.values(curriculum).flat()
        : [];

      const submitRes = await axios.post('http://localhost:5000/submit', {
        ...formData,
        subjects: subjectList,
      });

      alert(submitRes.data.message);
    } catch (err) {
      console.error('Error:', err);
      alert('Failed to generate curriculum or submit form');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', position: 'relative' }}>
      <h2>Curriculum Planner</h2>
      {loading && <LoadingOverlay />}
      <StudentForm onSubmit={handleFormSubmit} loading={loading} />
    </div>
  );
}

export default HomePage;

