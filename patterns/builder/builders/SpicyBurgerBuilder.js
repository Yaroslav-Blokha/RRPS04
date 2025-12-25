const BurgerBuilder = require('../BurgerBuilder');

class SpicyBurgerBuilder extends BurgerBuilder {
  buildBun() {
    this.burger.setBun('Булочка з перцем халапеньйо');
    return this;
  }

  buildPatty() {
    this.burger.setPatty('Гостра курячя котлета');
    return this;
  }

  buildCheese() {
    this.burger.setCheese('Перцевий джек');
    return this;
  }

  buildVegetables() {
    this.burger.addVegetable('Салат');
    this.burger.addVegetable('Халапеньйо');
    this.burger.addVegetable('Гострий перець');
    return this;
  }

  buildSauce() {
    this.burger.setSauce('Гострий соус шрірача');
    return this;
  }

  buildExtras() {
    this.burger.addExtra('Гострі чіпси');
    this.burger.addExtra('Табаско');
    return this;
  }
}

module.exports = SpicyBurgerBuilder;
