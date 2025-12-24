class ReceiptQueue {
  constructor() {
    this.queue = [];
    this.processing = false;
  }

  enqueue(receipt) {
    this.queue.push(receipt);
    console.log(`Чек додано до черги: ${receipt.orderId}`);
    console.log(`Сума: ${receipt.amount} грн`);
    console.log(`Товарів: ${receipt.items.length}`);
  }

  dequeue() {
    return this.queue.shift();
  }

  isEmpty() {
    return this.queue.length === 0;
  }

  size() {
    return this.queue.length;
  }

  setProcessing(status) {
    this.processing = status;
  }

  isProcessing() {
    return this.processing;
  }

  clear() {
    this.queue = [];
    this.processing = false;
  }
}

module.exports = ReceiptQueue;
