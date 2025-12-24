const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

class DatabaseConnection {
  constructor() {
    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }

    this.client = null;
    this.connected = false;
    this.connectionAttempts = 0;
    this.maxRetries = 3;

    DatabaseConnection.instance = this;
  }

  async connect() {
    if (this.connected) {
      console.log('Вже підключено до Supabase\n');
      return this.client;
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY;

    // Перевірка наявності credentials
    if (!supabaseUrl || !supabaseKey) {
      console.error('\nПОМИЛКА: Supabase credentials не знайдено!');
      return null;
    }

    try {
      this.connectionAttempts++;
      console.log(`Підключення до Supabase (спроба ${this.connectionAttempts})...`);

      this.client = createClient(supabaseUrl, supabaseKey);

      const { data, error } = await this.client
        .from('receipts')
        .select('count', { count: 'exact', head: true });

      if (error && error.code === '42P01') {
        console.error('\nПОМИЛКА: Таблиця receipts не знайдена!');
        return null;
      }

      if (error) {
        throw error;
      }

      this.connected = true;
      console.log('Успішно підключено до Supabase\n');
      return this.client;

    } catch (error) {
      console.error(`\nПомилка підключення до Supabase:`, error.message);

      if (this.connectionAttempts < this.maxRetries) {
        console.log(`Повторна спроба через 2 секунди...`);
        await this.sleep(2000);
        return this.connect();
      }

      console.error('\nНе вдалося підключитися після', this.maxRetries, 'спроб\n');
      return null;
    }
  }

  getClient() {
    if (!this.connected) {
      throw new Error('База даних не підключена. Викличте connect() спочатку.');
    }
    return this.client;
  }
  isConnected() {
    return this.connected;
  }

  disconnect() {
    this.connected = false;
    this.client = null;
    console.log('🔌 Відключено від Supabase');
  }

  getStats() {
    return {
      connected: this.connected,
      connectionAttempts: this.connectionAttempts,
      hasClient: !!this.client
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static reset() {
    if (DatabaseConnection.instance) {
      DatabaseConnection.instance.disconnect();
      DatabaseConnection.instance = null;
    }
  }
}

module.exports = DatabaseConnection;
