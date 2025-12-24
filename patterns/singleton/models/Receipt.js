// Модель чека

class Receipt {
  constructor({ orderId, amount, items }) {
    this.id = null;
    this.orderId = orderId;
    this.amount = amount;
    this.items = items;
    this.timestamp = new Date();
    this.status = 'pending'; // pending | processing | completed | failed
    this.errorMessage = null;
    this.processedAt = null;
  }

  setStatus(status) {
    this.status = status;
    if (status === 'completed') {
      this.processedAt = new Date();
    }
  }

  setError(message) {
    this.status = 'failed';
    this.errorMessage = message;
  }

  toDatabase() {
    const data = {
      order_id: this.orderId,
      amount: this.amount,
      items: this.items,
      timestamp: this.timestamp.toISOString(),
      status: this.status,
      error_message: this.errorMessage,
      processed_at: this.processedAt ? this.processedAt.toISOString() : null
    };

    if (this.id) {
      data.id = this.id;
    }

    return data;
  }

  static fromDatabase(data) {
    const receipt = new Receipt({
      orderId: data.order_id,
      amount: parseFloat(data.amount),
      items: data.items
    });

    receipt.id = data.id;
    receipt.timestamp = new Date(data.timestamp);
    receipt.status = data.status;
    receipt.errorMessage = data.error_message;
    receipt.processedAt = data.processed_at ? new Date(data.processed_at) : null;

    return receipt;
  }
}

module.exports = Receipt;
