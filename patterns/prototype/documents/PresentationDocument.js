const Document = require('../Document');

class PresentationDocument extends Document {
  constructor(title, content, author) {
    super(title, content, author);
    this.slides = [];
    this.theme = 'Стандартна';
    this.transition = 'Fade';
  }

  addSlide(slideContent) {
    this.slides.push(slideContent);
  }

  setTheme(theme) {
    this.theme = theme;
  }

  setTransition(transition) {
    this.transition = transition;
  }

  clone() {
    const cloned = new PresentationDocument(this.title, this.content, this.author);
    cloned.slides = [...this.slides];
    cloned.theme = this.theme;
    cloned.transition = this.transition;
    cloned.metadata = { ...this.metadata };
    return cloned;
  }

  getInfo() {
    let info = `\nПрезентація:\n`;
    info += `- Назва: ${this.title}\n`;
    info += `- Автор: ${this.author}\n`;
    info += `- Слайдів: ${this.slides.length}\n`;
    info += `- Тема: ${this.theme}\n`;
    info += `- Перехід: ${this.transition}\n`;
    info += `- Створено: ${this.createdAt.toLocaleString()}\n`;
    return info;
  }
}

module.exports = PresentationDocument;
