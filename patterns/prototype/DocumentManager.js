class DocumentManager {
  constructor() {
    this.prototypes = {};
  }

  registerPrototype(name, prototype) {
    this.prototypes[name] = prototype;
  }

  cloneDocument(name) {
    const prototype = this.prototypes[name];
    if (!prototype) {
      throw new Error(`Прототип "${name}" не знайдено`);
    }
    return prototype.clone();
  }

  getPrototypeNames() {
    return Object.keys(this.prototypes);
  }

  removePrototype(name) {
    delete this.prototypes[name];
  }
}

module.exports = DocumentManager;
