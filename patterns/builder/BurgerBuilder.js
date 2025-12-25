const Burger = require('./Burger');

class BurgerBuilder {
  constructor() {
    this.burger = new Burger();
  }

  reset() {
    this.burger = new Burger();
  }

  buildBun() {
    return this;
  }

  buildPatty() {
    return this;
  }

  buildCheese() {
    return this;
  }

  buildVegetables() {
    return this;
  }

  buildSauce() {
    return this;
  }

  buildExtras() {
    return this;
  }

  getBurger() {
    const result = this.burger;
    this.reset();
    return result;
  }
}

module.exports = BurgerBuilder;
