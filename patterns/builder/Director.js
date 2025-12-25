class Director {
  constructor(builder) {
    this.builder = builder;
  }

  setBuilder(builder) {
    this.builder = builder;
  }

  makeFullBurger() {
    return this.builder
      .buildBun()
      .buildPatty()
      .buildCheese()
      .buildVegetables()
      .buildSauce()
      .buildExtras()
      .getBurger();
  }

  makeSimpleBurger() {
    return this.builder
      .buildBun()
      .buildPatty()
      .buildCheese()
      .getBurger();
  }

  makeNoCheeseBurger() {
    return this.builder
      .buildBun()
      .buildPatty()
      .buildVegetables()
      .buildSauce()
      .getBurger();
  }
}

module.exports = Director;
