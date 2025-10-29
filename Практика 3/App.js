import React from 'react';
import PaymentForm from './components/PaymentForm';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Robokassa Payment Demo</h1>
        <p>Демонстрация интеграции платежной системы Robokassa</p>
      </header>
      <main>
        <PaymentForm />
      </main>
    </div>
  );
}

export default App;