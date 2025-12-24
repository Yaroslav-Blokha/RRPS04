const ReceiptService = require('./services/ReceiptService');
const SalesReceiptFactory = require('./factories/SalesReceiptFactory');
const RefundReceiptFactory = require('./factories/RefundReceiptFactory');
const GiftReceiptFactory = require('./factories/GiftReceiptFactory');

function testFactoryMethod() {
  const receiptService = new ReceiptService(new SalesReceiptFactory());

  console.log('1. Створення чека продажу:');
  const salesReceipt = receiptService.processReceipt(
    [
      { name: 'Ноутбук Lenovo', price: 15999, quantity: 1 },
      { name: 'Миша бездротова', price: 350, quantity: 1 },
      { name: 'Килимок для миші', price: 120, quantity: 1 }
    ],
    'Картка'
  );

  console.log('2. Створення чека повернення:');
  receiptService.setFactory(new RefundReceiptFactory());
  const refundReceipt = receiptService.processReceipt(
    [
      { name: 'Миша бездротова', price: 350, quantity: 1 }
    ],
    salesReceipt.receiptNumber,
    'Товар не підійшов'
  );

  console.log('3. Створення подарункового чека:');
  receiptService.setFactory(new GiftReceiptFactory());
  const giftReceipt = receiptService.processReceipt(
    [
      { name: 'Телефон Samsung', price: 8999, quantity: 1 },
      { name: 'Чохол для телефону', price: 250, quantity: 1 },
      { name: 'Захисне скло', price: 150, quantity: 1 }
    ],
    'З днем народження! Бажаємо щастя та здоров\'я!'
  );
}

testFactoryMethod();
