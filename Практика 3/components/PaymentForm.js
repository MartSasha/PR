import React, { useState } from 'react';
import RobokassaService from '../services/robokassaService';
import PaymentStatus from './PaymentStatus';
import Loader from './Loader';

const PaymentForm = () => {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.description) {
      setPaymentStatus({
        status: 'error',
        message: 'Пожалуйста, заполните все обязательные поля'
      });
      return;
    }

    if (parseFloat(formData.amount) <= 0) {
      setPaymentStatus({
        status: 'error',
        message: 'Сумма платежа должна быть больше 0'
      });
      return;
    }

    setLoading(true);
    setPaymentStatus(null);

    try {
      // Генерация данных для платежа
      const paymentData = {
        amount: formData.amount,
        invoiceId: RobokassaService.generateInvoiceId(),
        description: formData.description,
        email: formData.email || undefined
      };

      // Создание URL для перенаправления в Robokassa
      const paymentUrl = RobokassaService.createPaymentUrl(paymentData);
      
      // Имитация задержки для демонстрации
      setTimeout(() => {
        setLoading(false);
        // В реальном приложении здесь будет перенаправление
        // window.location.href = paymentUrl;
        
        // Для демонстрации показываем успешный статус
        setPaymentStatus({
          status: 'success',
          message: `Платеж на сумму ${formData.amount} USD успешно создан. В реальном приложении вы будете перенаправлены в Robokassa.`
        });
        
        // Сохраняем данные платежа в localStorage для демонстрации
        localStorage.setItem('lastPayment', JSON.stringify(paymentData));
      }, 2000);

    } catch (error) {
      setLoading(false);
      setPaymentStatus({
        status: 'error',
        message: `Ошибка при создании платежа: ${error.message}`
      });
    }
  };

  const handleRetry = () => {
    setPaymentStatus(null);
    setFormData({
      amount: '',
      description: '',
      email: ''
    });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="payment-container">
      <div className="payment-form-wrapper">
        <h2>Оплата через Robokassa</h2>
        
        {paymentStatus ? (
          <PaymentStatus
            status={paymentStatus.status}
            message={paymentStatus.message}
            onRetry={handleRetry}
          />
        ) : (
          <form onSubmit={handleSubmit} className="payment-form">
            <div className="form-group">
              <label htmlFor="amount">
                Сумма платежа (USD) *
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="Введите сумму"
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">
                Описание платежа *
              </label>
              <input
                type="text"
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Назначение платежа"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email для уведомлений
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Ваш email"
              />
            </div>

            <button type="submit" className="pay-button">
              Перейти к оплате
            </button>

            <div className="payment-info">
              <h4>Демонстрационное приложение</h4>
              <p>Это тестовая интеграция с Robokassa. В реальном приложении вы будете перенаправлены на страницу оплаты Robokassa.</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PaymentForm;