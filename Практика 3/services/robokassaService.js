import CryptoJS from 'crypto-js';
import { ROBOKASSA_CONFIG } from '../config';

export class RobokassaService {
  // Генерация подписи для платежа
  static generateSignature(login, outSum, invId, password, customParams = {}) {
    let signatureString = `${login}:${outSum}:${invId}`;
    
    // Добавляем пользовательские параметры в подпись
    Object.keys(customParams).sort().forEach(key => {
      signatureString += `:${key}=${customParams[key]}`;
    });
    
    signatureString += `:${password}`;
    
    return CryptoJS.MD5(signatureString).toString().toLowerCase();
  }

  // Создание URL для перенаправления в Robokassa
  static createPaymentUrl(paymentData) {
    const {
      merchantLogin,
      testPassword1,
      baseUrl,
      isTest
    } = ROBOKASSA_CONFIG;

    const {
      amount,
      invoiceId,
      description,
      email,
      currency = 'USD',
      culture = 'ru'
    } = paymentData;

    // Параметры для подписи
    const customParams = {};
    if (email) customParams.Email = email;
    if (currency) customParams.InCurr = currency;

    // Генерация подписи
    const signature = this.generateSignature(
      merchantLogin,
      amount,
      invoiceId,
      testPassword1,
      customParams
    );

    // Создание URL с параметрами
    const params = new URLSearchParams({
      MerchantLogin: merchantLogin,
      OutSum: amount,
      InvId: invoiceId,
      Description: description,
      SignatureValue: signature,
      IsTest: isTest ? 1 : 0,
      Culture: culture,
      ...customParams
    });

    return `${baseUrl}?${params.toString()}`;
  }

  // Проверка подписи в ответе от Robokassa
  static verifyResultSignature(params, password) {
    const { OutSum, InvId, SignatureValue, ...otherParams } = params;
    
    let signatureString = `${OutSum}:${InvId}:${password}`;
    
    // Добавляем дополнительные параметры в отсортированном порядке
    Object.keys(otherParams)
      .sort()
      .forEach(key => {
        if (key !== 'SignatureValue' && key !== 'Shp_') {
          signatureString += `:${key}=${otherParams[key]}`;
        }
      });
    
    const calculatedSignature = CryptoJS.MD5(signatureString).toString().toLowerCase();
    return calculatedSignature === SignatureValue.toLowerCase();
  }

  // Генерация уникального ID счета
  static generateInvoiceId() {
    return `inv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export default RobokassaService;