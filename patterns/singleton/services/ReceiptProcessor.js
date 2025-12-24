class ReceiptProcessor {
  constructor() {
    this.failureRate = 0.1;
  }

  async process(receipt) {
    console.log(`\nОбробка чека ${receipt.orderId}...`);

    receipt.setStatus('processing');

    const printTime = 2000 + Math.random() * 1000;
    console.log(`Друк чека... (${Math.round(printTime / 1000)} сек)`);

    await this.sleep(printTime);

    const hasFailed = Math.random() < this.failureRate;

    if (hasFailed) {
      receipt.setError('Помилка друку: принтер недоступний');
      console.log(receipt.errorMessage);
      return false;
    }

    receipt.setStatus('completed');
    console.log(`Чек успішно оброблено`);
    console.log(`Деталі:`);

    receipt.items.forEach((item, index) => {
      const total = item.price * item.quantity;
      console.log(`${index + 1}. ${item.name} - ${item.quantity} шт × ${item.price} грн = ${total} грн`);
    });

    console.log(`Загальна сума: ${receipt.amount} грн`);

    return true;
  }

  setFailureRate(rate) {
    if (rate >= 0 && rate <= 1) {
      this.failureRate = rate;
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = ReceiptProcessor;
