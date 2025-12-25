const BurgerBuilder = require('../BurgerBuilder');

class VeganBurgerBuilder extends BurgerBuilder {
  buildBun() {
    this.burger.setBun('Цільнозернова булочка');
    return this;
  }

  buildPatty() {
    this.burger.setPatty('Котлета з нуту');
    return this;
  }

  buildCheese() {
    this.burger.setCheese('Веганський сир');
    return this;
  }

  buildVegetables() {
    this.burger.addVegetable('Салат');
    this.burger.addVegetable('Помідор');
    this.burger.addVegetable('Авокадо');
    this.burger.addVegetable('Червона капуста');
    return this;
  }

  buildSauce() {
    this.burger.setSauce('Веганський майонез');
    return this;
  }

  buildExtras() {
    this.burger.addExtra('Хумус');
    return this;
  }
}

module.exports = VeganBurgerBuilder;
