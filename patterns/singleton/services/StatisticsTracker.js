class StatisticsTracker {
  constructor() {
    this.stats = {
      total: 0,
      completed: 0,
      failed: 0,
      pending: 0
    };
  }

  addReceipt() {
    this.stats.total++;
    this.stats.pending++;
  }

  markCompleted() {
    this.stats.pending--;
    this.stats.completed++;
  }

  markFailed() {
    this.stats.pending--;
    this.stats.failed++;
  }

  getStats() {
    return { ...this.stats };
  }

  display() {
    console.log('СТАТИСТИКА');
    console.log(`Всього чеків:      ${this.stats.total}`);
    console.log(`Оброблено:         ${this.stats.completed}`);
    console.log(`Помилки:           ${this.stats.failed}`);
    console.log(`В черзі:           ${this.stats.pending}`);

    if (this.stats.total > 0) {
      const successRate = ((this.stats.completed / this.stats.total) * 100).toFixed(1);
      console.log(`Успішність:        ${successRate}%`);
    }
  }

  reset() {
    this.stats = {
      total: 0,
      completed: 0,
      failed: 0,
      pending: 0
    };
  }
}

module.exports = StatisticsTracker;
