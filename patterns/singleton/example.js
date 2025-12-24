const ReceiptDeliveryService = require('./services/ReceiptDeliveryService');

async function main() {
  try {
    const service1 = new ReceiptDeliveryService();
    await service1.initialize();

    const service2 = new ReceiptDeliveryService();
    console.log('Створюємо другий екземпляр ReceiptDeliveryService...');
    console.log(`Перевірка: service1 === service2: ${service1 === service2}`);

    await service1.addReceipt({
      orderId: 'ORDER-001',
      amount: 1299.99,
      items: [
        { name: 'Ноутбук Lenovo', price: 999.99, quantity: 1 },
        { name: 'Миша Logitech', price: 150.00, quantity: 2 }
      ]
    });

    await sleep(500);

    await service2.addReceipt({
      orderId: 'ORDER-002',
      amount: 2499.50,
      items: [
        { name: 'Монітор Samsung 27"', price: 1999.50, quantity: 1 },
        { name: 'Кабель HDMI', price: 250.00, quantity: 2 }
      ]
    });

    await sleep(500);

    await service1.addReceipt({
      orderId: 'ORDER-003',
      amount: 899.00,
      items: [
        { name: 'Клавіатура механічна', price: 599.00, quantity: 1 },
        { name: 'Килимок для миші', price: 150.00, quantity: 2 }
      ]
    });

    await sleep(500);

    await service2.addReceipt({
      orderId: 'ORDER-004',
      amount: 3499.99,
      items: [
        { name: 'Відеокарта RTX 3060', price: 2999.99, quantity: 1 },
        { name: 'Термопаста', price: 250.00, quantity: 2 }
      ]
    });

    await sleep(500);

    await service1.addReceipt({
      orderId: 'ORDER-005',
      amount: 1599.00,
      items: [
        { name: 'SSD 1TB', price: 1299.00, quantity: 1 },
        { name: 'USB флешка 64GB', price: 150.00, quantity: 2 }
      ]
    });

    console.log('\nСтатус черги\n');
    const queueStatus = service1.getQueueStatus();
    console.log(`В черзі: ${queueStatus.inQueue} чеків`);
    console.log(`Обробка активна: ${queueStatus.processing ? 'Так' : 'Ні'}`);
    console.log(`Статистика:`);
    console.log(`   - Всього: ${queueStatus.stats.total}`);
    console.log(`   - Оброблено: ${queueStatus.stats.completed}`);
    console.log(`   - Помилки: ${queueStatus.stats.failed}`);
    console.log(`   - В черзі: ${queueStatus.stats.pending}`);

    console.log('Зачекайте, поки всі чеки будуть оброблені...\n');

    while (service1.queue.isProcessing() || service1.queue.size() > 0) {
      await sleep(1000);
    }

    service1.displayStats();

    const allReceipts = await service1.getAllReceipts();
    console.log(`Всього чеків в БД: ${allReceipts.length}\n`);

    const completedReceipts = await service1.getReceiptsByStatus('completed');
    const failedReceipts = await service1.getReceiptsByStatus('failed');

    console.log(`Успішно оброблено: ${completedReceipts.length}`);
    console.log(`З помилками: ${failedReceipts.length}\n`);

    if (failedReceipts.length > 0) {
      console.log('Чеки з помилками:');
      failedReceipts.forEach(receipt => {
        console.log(`  - ${receipt.orderId}: ${receipt.errorMessage}`);
      });
      console.log();
    }
  } catch (error) {
    console.error('\nПомилка:', error.message);
    process.exit(1);
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

main().then(() => {
  console.log('Програма завершена успішно\n');
}).catch(error => {
  console.error(error);
  process.exit(1);
});
