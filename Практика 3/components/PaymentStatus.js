import React from 'react';

const PaymentStatus = ({ status, message, onRetry }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'pending':
        return '⏳';
      default:
        return 'ℹ️';
    }
  };

  const getStatusClass = () => {
    switch (status) {
      case 'success':
        return 'status-success';
      case 'error':
        return 'status-error';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-info';
    }
  };

  return (
    <div className={`payment-status ${getStatusClass()}`}>
      <div className="status-icon">{getStatusIcon()}</div>
      <div className="status-content">
        <h3>{status === 'success' ? 'Успешно!' : status === 'error' ? 'Ошибка' : 'В процессе'}</h3>
        <p>{message}</p>
        {status === 'error' && onRetry && (
          <button onClick={onRetry} className="retry-button">
            Попробовать снова
          </button>
        )}
      </div>
    </div>
  );
};

export default PaymentStatus;