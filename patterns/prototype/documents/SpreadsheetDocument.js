const Document = require('../Document');

class SpreadsheetDocument extends Document {
  constructor(title, content, author) {
    super(title, content, author);
    this.rows = 100;
    this.columns = 26;
    this.formulas = [];
  }

  setDimensions(rows, columns) {
    this.rows = rows;
    this.columns = columns;
  }

  addFormula(formula) {
    this.formulas.push(formula);
  }

  clone() {
    const cloned = new SpreadsheetDocument(this.title, this.content, this.author);
    cloned.rows = this.rows;
    cloned.columns = this.columns;
    cloned.formulas = [...this.formulas];
    cloned.metadata = { ...this.metadata };
    return cloned;
  }

  getInfo() {
    let info = `\nТабличний документ:\n`;
    info += `- Назва: ${this.title}\n`;
    info += `- Автор: ${this.author}\n`;
    info += `- Розміри: ${this.rows} рядків x ${this.columns} стовпців\n`;
    info += `- Формули: ${this.formulas.length} шт.\n`;
    info += `- Створено: ${this.createdAt.toLocaleString()}\n`;
    return info;
  }
}

module.exports = SpreadsheetDocument;
