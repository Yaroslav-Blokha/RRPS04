class Burger {
  constructor() {
    this.bun = '';
    this.patty = '';
    this.cheese = '';
    this.vegetables = [];
    this.sauce = '';
    this.extras = [];
  }

  setBun(bun) {
    this.bun = bun;
  }

  setPatty(patty) {
    this.patty = patty;
  }

  setCheese(cheese) {
    this.cheese = cheese;
  }

  addVegetable(vegetable) {
    this.vegetables.push(vegetable);
  }

  setSauce(sauce) {
    this.sauce = sauce;
  }

  addExtra(extra) {
    this.extras.push(extra);
  }

  getDescription() {
    let description = `\nБургер:\n`;
    description += `- Булочка: ${this.bun}\n`;
    description += `- Котлета: ${this.patty}\n`;
    description += `- Сир: ${this.cheese}\n`;
    description += `- Овочі: ${this.vegetables.join(', ')}\n`;
    description += `- Соус: ${this.sauce}\n`;
    if (this.extras.length > 0) {
      description += `- Додатково: ${this.extras.join(', ')}\n`;
    }
    return description;
  }
}

module.exports = Burger;
