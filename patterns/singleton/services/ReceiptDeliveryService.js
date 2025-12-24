const DatabaseConnection = require('../../../database/DatabaseConnection');
const Receipt = require('../models/Receipt');
const ReceiptQueue = require('../services/ReceiptQueue');
const ReceiptProcessor = require('../services/ReceiptProcessor');
const StatisticsTracker = require('../services/StatisticsTracker');

class ReceiptDeliveryService {
  constructor() {
    if (ReceiptDeliveryService.instance) {
      return ReceiptDeliveryService.instance;
    }

    this.db = null;
    this.queue = new ReceiptQueue();
    this.processor = new ReceiptProcessor();
    this.statistics = new StatisticsTracker();

    ReceiptDeliveryService.instance = this;
  }

  async initialize() {
    const dbConnection = new DatabaseConnection();
    this.db = await dbConnection.connect();

    if (!this.db) {
      throw new Error('Не вдалося підключитися до бази даних.');
    }

  }

  async addReceipt(receiptData) {
    const receipt = new Receipt(receiptData);

    this.queue.enqueue(receipt);
    this.statistics.addReceipt();

    await this.saveToDatabase(receipt);

    if (!this.queue.isProcessing()) {
      this.startProcessing();
    }

    return receipt;
  }

  async saveToDatabase(receipt) {
    try {
      const { data, error } = await this.db
        .from('receipts')
        .insert([receipt.toDatabase()])
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        receipt.id = data[0].id;
      }

      console.log(`Збережено в БД (ID: ${receipt.id})\n`);
    } catch (error) {
      console.error(error.message);
      throw error;
    }
  }


  async startProcessing() {
    if (this.queue.isProcessing()) {
      console.log('Обробка вже запущена');
      return;
    }

    this.queue.setProcessing(true);
    console.log('Початок обробки черги...');

    while (!this.queue.isEmpty()) {
      const receipt = this.queue.dequeue();
      await this.processReceipt(receipt);
    }

    this.queue.setProcessing(false);
    console.log('\nЧерга порожня. Обробка зупинена.\n');
  }

  async processReceipt(receipt) {
    await this.updateReceiptInDB(receipt);

    const success = await this.processor.process(receipt);

    if (success) {
      this.statistics.markCompleted();
    } else {
      this.statistics.markFailed();
    }

    await this.updateReceiptInDB(receipt);

    return receipt;
  }

  async updateReceiptInDB(receipt) {
    try {
      const { error } = await this.db
        .from('receipts')
        .update(receipt.toDatabase())
        .eq('id', receipt.id);

      if (error) throw error;
    } catch (error) {
      console.error(error.message);
    }
  }

  getQueueStatus() {
    return {
      inQueue: this.queue.size(),
      processing: this.queue.isProcessing(),
      stats: this.statistics.getStats()
    };
  }

  async getAllReceipts() {
    try {
      const { data, error } = await this.db
        .from('receipts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(Receipt.fromDatabase);
    } catch (error) {
      console.error(error.message);
      return [];
    }
  }

  async getReceiptsByStatus(status) {
    try {
      const { data, error } = await this.db
        .from('receipts')
        .select('*')
        .eq('status', status)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(Receipt.fromDatabase);
    } catch (error) {
      console.error(error.message);
      return [];
    }
  }

  displayStats() {
    this.statistics.display();
  }

  reset() {
    this.queue.clear();
    this.statistics.reset();
  }

  static reset() {
    ReceiptDeliveryService.instance = null;
  }
}

module.exports = ReceiptDeliveryService;
