// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './App.jsx'; // Rename to HomePage.jsx if preferred
import TopicsPage from './TopicsPage.jsx';
import TopicDetails from './TopicDetails.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route path="/topic/:topic" element={<TopicDetails />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
