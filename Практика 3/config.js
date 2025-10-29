// Конфигурация для работы с Robokassa (тестовые данные)
export const ROBOKASSA_CONFIG = {
  // Тестовые учетные данные
  merchantLogin: 'demo', // Логин магазина для тестов
  testPassword1: 'password_1', // Пароль 1 для тестов
  testPassword2: 'password_2', // Пароль 2 для тестов
  
  // URL-адреса Robokassa
  baseUrl: 'https://auth.robokassa.ru/Merchant/Index.aspx',
  resultUrl: `${window.location.origin}/payment-result`,
  successUrl: `${window.location.origin}/payment-success`,
  failUrl: `${window.location.origin}/payment-fail`,
  
  // Режим тестирования
  isTest: true
};