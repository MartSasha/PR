import React from 'react';
import '../styles/App.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p>Обработка платежа...</p>
    </div>
  );
};

export default Loader;