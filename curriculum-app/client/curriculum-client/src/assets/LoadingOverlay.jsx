// components/LoadingOverlay.jsx
import React from 'react';

const overlayStyles = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
  fontSize: '1.5rem',
  fontWeight: 'bold',
  flexDirection: 'column',
};

const spinner = {
  width: '50px',
  height: '50px',
  border: '6px solid #ddd',
  borderTop: '6px solid #007bff',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  marginBottom: '1rem',
};

const LoadingOverlay = () => (
  <div style={overlayStyles}>
    <div style={spinner}></div>
    <div>Please wait, your curriculum is being generated...</div>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export default LoadingOverlay;
