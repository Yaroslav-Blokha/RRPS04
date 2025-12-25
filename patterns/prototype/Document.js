class Document {
  constructor(title, content, author) {
    this.title = title || '';
    this.content = content || '';
    this.author = author || '';
    this.createdAt = new Date();
    this.metadata = {};
  }

  clone() {
    return null;
  }

  setTitle(title) {
    this.title = title;
  }

  setContent(content) {
    this.content = content;
  }

  setAuthor(author) {
    this.author = author;
  }

  addMetadata(key, value) {
    this.metadata[key] = value;
  }

  getInfo() {
    return '';
  }
}

module.exports = Document;
