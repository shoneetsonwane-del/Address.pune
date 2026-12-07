/* ADDRESS, The Bunglow: MENU DATA
   Edit prices or items here. Each item is [name, price, style].
   style: "add" = italic add-on line, "sub" = indented size line. Leave price "" for a line without a price. */
const MENU = {
  food: [
    { title: "Breakfast", note: "All omelettes are served with bread and hashbrown.", items: [
      ["Sunny Side Up", "185"], ["Bhurji/Masala Omelette/Scrambled Eggs", "205"], ["Pesto Cream Cheese Omelette", "235"],
      ["Truffle Mushroom Omelette", "245"], ["Shakshouka", "265"], ["Turkish Eggs", "275"], ["Ros Omelette", "285"],
      ["Bacon Chilli Oil Scramble", "305"] ] },
    { title: "Bowls", items: [["Berry Bowl", "375"], ["Add On Almond/Oat Milk", "80", "add"]] },
    { title: "Open Toast", items: [
      ["Hummus Sweetcorn Salsa", "285"], ["(Add On Za'atar Chicken 50)", "", "add"], ["Garlic Labneh & Roasted Mushroom", "295"],
      ["Pumpkin Hummus", "330"], ["Sundried Tomato Pesto", "365"], ["Avocado Toast", "365"], ["(Add On Burrata 100)", "", "add"],
      ["High Protein Toast", "375"], ["Lamb Bolognese on Toast", "375"] ] },
    { title: "Sandwich", items: [
      ["Harissa Paneer in Poie", "295"], ["Roast Chicken Garlic Mayo with Poie", "295"], ["(Add Bacon Jam 50)", "", "add"],
      ["Ghee Roast Chicken with Poie", "305"], ["Pesto Sandwich in Poie", "305"], ["Cafreal Sandwich in Poie", "305"],
      ["Shrumami in Sourdough", "315"], ["Pesto Sandwich with Chicken in Poie", "325"], ["Cafreal Sandwich with Chicken in Poie", "325"],
      ["Goan Ros Cheese Melt in Sourdough", "345"], ["Ham & Cheese Sandwich in Sourdough", "385"], ["(Add Bacon Jam 50)", "", "add"],
      ["BLT in Poie with Bacon Jam", "385"] ] },
    { title: "Salads", items: [["Orange Quinoa", "305"], ["Grilled Chicken & Pomegranate", "325"]] },
    { title: "Sides", items: [
      ["Bacon", "215"], ["Salted Fries", "220"], ["Sweet Potato Chips", "235"], ["Peri Peri Fries", "240"], ["Truffle Fries", "315"] ] },
    { title: "French Toast", items: [["Espresso  Caramel", "400"]] },
    { title: "Pasta", items: [
      ["Alfredo Sauce", "355"], ["Arrabbiata Sauce", "365"], ["Aglio E Olio", "385"], ["Mac 'n' Cheese", "400"], ["Lamb Bolognese", "405"] ] },
    { title: "Large Plates", items: [
      ["Chicken Xacuti in Poie/Brown Rice", "455"], ["Veg Xacuti in Poie/Brown Rice", "455"], ["Chicken Cafreal", "455"], ["Veg Cafreal", "455"] ] },
    { title: "Desserts", items: [
      ["Strawberry Snowfall", "305"], ["Strawberry Matcha", "345"], ["Coconut Tiramisu", "355"], ["Skillet Cookie", "355"] ] }
  ],
  drinks: [
    { title: "Hot Coffee", items: [
      ["Espresso", "185"], ["Americano", "185"], ["Piccolo", "185"], ["Cortado:", ""], ["36ML", "185", "sub"], ["72ML", "215", "sub"],
      ["Cappuccino", "205"], ["Flat White Honey", "225"], ["Wild Honey Cappuccino", "230"], ["Cinammon Latte", "235"],
      ["Spanish Latte", "235"], ["Bombon", "245"], ["Affogato", "245"], ["Mocha", "245"] ] },
    { title: "Iced Coffee", items: [
      ["Iced Americano", "195"], ["Iced Espresso", "195"], ["Cold Coffee (Jaggery based)", "215"], ["Iced Mocha", "235"],
      ["Date Latte", "245"], ["Spanish Latte", "265"], ["Orange Tonic Espresso", "265"], ["Salt Coffee", "265"], ["Coconut Vietnamese", "295"] ] },
    { title: "Cold Drip", items: [["Whiskey Barrel", "295"]] },
    { title: "Matcha", note: "Ceremonial Grade", items: [
      ["Hot Matcha", "275"], ["Iced Matcha", "285"], ["Pandan Matcha", "315"], ["Coconut Matcha", "320"], ["Strawberry Matcha", "325"] ] },
    { title: "Cold Brew", items: [["Classic Cold Brew", "245"], ["Cold Brew Tonic", "265"], ["Yuzu Cold Brew", "275"]] },
    { title: "Specials", items: [
      ["Mont Blanc", "285"], ["Blue Pea Cloud", "295"], ["Whiskey Blanc", "315"], ["Zesty Mocha", "315"], ["Whiskey Chocolate", "325"] ] },
    { title: "Hot Chocolate", note: "Indian Speciality Chocolate", items: [
      ["64% Raukadella Estate", "275"], ["70% Raukadella Estate", "275"], ["45% Milk Chocolate", "275"], ["Orange Infused", "285"] ] },
    { title: "Coolers", items: [["Yuzu Iced Tea", "245"], ["Peach Breeze", "255"]] }
  ]
};
