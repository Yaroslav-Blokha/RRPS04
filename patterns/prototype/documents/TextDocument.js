const Document = require('../Document');

class TextDocument extends Document {
  constructor(title, content, author) {
    super(title, content, author);
    this.fontSize = 12;
    this.fontFamily = 'Arial';
    this.lineSpacing = 1.5;
  }

  setFontSize(size) {
    this.fontSize = size;
  }

  setFontFamily(family) {
    this.fontFamily = family;
  }

  setLineSpacing(spacing) {
    this.lineSpacing = spacing;
  }

  clone() {
    const cloned = new TextDocument(this.title, this.content, this.author);
    cloned.fontSize = this.fontSize;
    cloned.fontFamily = this.fontFamily;
    cloned.lineSpacing = this.lineSpacing;
    cloned.metadata = { ...this.metadata };
    return cloned;
  }

  getInfo() {
    let info = `\nТекстовий документ:\n`;
    info += `- Назва: ${this.title}\n`;
    info += `- Автор: ${this.author}\n`;
    info += `- Вміст: ${this.content.substring(0, 50)}...\n`;
    info += `- Шрифт: ${this.fontFamily}, ${this.fontSize}pt\n`;
    info += `- Інтервал: ${this.lineSpacing}\n`;
    info += `- Створено: ${this.createdAt.toLocaleString()}\n`;
    return info;
  }
}

module.exports = TextDocument;
