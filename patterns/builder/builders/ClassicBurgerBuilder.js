const BurgerBuilder = require('../BurgerBuilder');

class ClassicBurgerBuilder extends BurgerBuilder {
  buildBun() {
    this.burger.setBun('Булочка з кунжутом');
    return this;
  }

  buildPatty() {
    this.burger.setPatty('Яловича котлета');
    return this;
  }

  buildCheese() {
    this.burger.setCheese('Чеддер');
    return this;
  }

  buildVegetables() {
    this.burger.addVegetable('Салат');
    this.burger.addVegetable('Помідор');
    this.burger.addVegetable('Огірок');
    this.burger.addVegetable('Цибуля');
    return this;
  }

  buildSauce() {
    this.burger.setSauce('Класичний соус');
    return this;
  }

  buildExtras() {
    this.burger.addExtra('Бекон');
    return this;
  }
}

module.exports = ClassicBurgerBuilder;
