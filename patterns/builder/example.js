const Director = require('./Director');
const ClassicBurgerBuilder = require('./builders/ClassicBurgerBuilder');
const VeganBurgerBuilder = require('./builders/VeganBurgerBuilder');
const SpicyBurgerBuilder = require('./builders/SpicyBurgerBuilder');

function testBurgerBuilder() {
  const director = new Director(new ClassicBurgerBuilder());

  console.log('1. Класичний бургер:');
  director.setBuilder(new ClassicBurgerBuilder());
  const classicBurger = director.makeFullBurger();
  console.log(classicBurger.getDescription());

  console.log('2. Вегетаріанський бургер:');
  director.setBuilder(new VeganBurgerBuilder());
  const veganBurger = director.makeSimpleBurger();
  console.log(veganBurger.getDescription());

  console.log('3. Гострий бургер:');
  director.setBuilder(new SpicyBurgerBuilder());
  const spicyBurger = director.makeNoCheeseBurger();
  console.log(spicyBurger.getDescription());

  console.log('4. Кастомний бургер:');
  const customBuilder = new ClassicBurgerBuilder();
  const customBurger = customBuilder
    .buildBun()
    .buildPatty()
    .buildCheese()
    .buildVegetables()
    .buildSauce()
    .getBurger();
  console.log(customBurger.getDescription());
}

testBurgerBuilder();
