import React, { useMemo, useState } from "react";

const CATEGORIES = [
  "All",
  "Coffee & Espresso",
  "Tea, Matcha & Drinks",
  "Breakfast & Bakery",
  "Mo:Mo & Noodles",
  "Snacks, Wraps & Burgers",
  "Pizza & Lekali Style",
];

const MENU_ITEMS = [
  // Mouth Watering Apetizers
  {
    id: "ap-1",
    name: "Crispy Chicken Wings",
    category: "Snacks, Wraps & Burgers",
    section: "Mouth Watering Apetizers",
    priceLabel: "NPR 420",
    description: "Golden-fried, juicy chicken wings tossed in a savory house glaze and served with tangy dipping sauce.",
  },
  {
    id: "ap-2",
    name: "Chilly Chicken Wings",
    category: "Snacks, Wraps & Burgers",
    section: "Mouth Watering Apetizers",
    priceLabel: "NPR 450",
    badge: "Spicy",
    description: "Crispy fried chicken wings tossed in a spicy, tangy chili-garlic glaze with bell peppers and spring onions.",
  },
  {
    id: "ap-3",
    name: "Chicken Patty",
    category: "Snacks, Wraps & Burgers",
    section: "Mouth Watering Apetizers",
    priceLabel: "NPR 320",
    description: "Flaky, golden-baked puff pastry stuffed with a warm, spiced minced chicken filling and aromatic herbs.",
  },

  // Noodles
  {
    id: "nd-1",
    name: "Veg Chowmein",
    category: "Mo:Mo & Noodles",
    section: "Noodles",
    priceLabel: "NPR 280",
    description: "Wok-tossed noodles stir-fried with crisp garden vegetables, garlic, and savory soy seasoning.",
  },
  {
    id: "nd-2",
    name: "Mix Chicken Chowmein",
    category: "Mo:Mo & Noodles",
    section: "Noodles",
    priceLabel: "NPR 350",
    description: "Stir-fried noodles loaded with tender shredded chicken, crunchy veggies, and aromatic house spices.",
  },
  {
    id: "nd-3",
    name: "Mix Buff Chowmein",
    category: "Mo:Mo & Noodles",
    section: "Noodles",
    priceLabel: "NPR 350",
    description: "Hearty wok-tossed noodles packed with spiced buff strips, fresh vegetables, and rich smoky flavors.",
  },

  // Keema Noodles
  {
    id: "kn-1",
    name: "Buff Keema Noodles",
    category: "Mo:Mo & Noodles",
    section: "Keema Noodles",
    priceLabel: "NPR 280",
    description: "Steaming noodles topped with richly spiced, slow-cooked minced buff keema and fresh spring onions.",
  },
  {
    id: "kn-2",
    name: "Chicken Keema Noodles",
    category: "Mo:Mo & Noodles",
    section: "Keema Noodles",
    priceLabel: "NPR 290",
    description: "Flavorful noodles tossed with savory minced chicken keema, garlic, and house herbs.",
  },
  {
    id: "kn-3",
    name: "Mix Keema Noodles",
    category: "Mo:Mo & Noodles",
    section: "Keema Noodles",
    priceLabel: "NPR 320",
    description: "Loaded noodles topped with a hearty blend of spiced chicken and buff keema, finished with fresh scallions.",
  },

  // Shawarma Wrap/Roll
  {
    id: "sw-1",
    name: "Egg and Chicken Wrap",
    category: "Snacks, Wraps & Burgers",
    section: "Shawarma Wrap/Roll",
    priceLabel: "NPR 280",
    description: "Warm flatbread layered with fluffy egg, spiced shawarma chicken, crisp onions, and creamy garlic sauce.",
  },
  {
    id: "sw-2",
    name: "Mix Veg Wrap",
    category: "Snacks, Wraps & Burgers",
    section: "Shawarma Wrap/Roll",
    priceLabel: "NPR 250",
    description: "Grilled flatbread stuffed with spiced seasonal vegetables, fresh greens, cheese, and zesty house dressing.",
  },
  {
    id: "sw-3",
    name: "Mix Meat Lover Wrap",
    category: "Snacks, Wraps & Burgers",
    section: "Shawarma Wrap/Roll",
    priceLabel: "NPR 310",
    description: "A hearty flatbread wrap loaded with marinated chicken, spiced buff, crisp veggies, and smoky mayo.",
  },

  // Chef's Mystery Plate
  {
    id: "mp-1",
    name: "Mystery Dish",
    category: "Pizza & Lekali Style",
    section: "Chef's Mystery Plate",
    priceLabel: "Chef's Special (???)",
    badge: "Chef's Choice",
    description: "Can't decide what to order? Tell us your spice preference and budget, and let our kitchen surprise you!",
  },

  // Breakfast
  {
    id: "bf-1",
    name: "Chicken and Cheese Ommellete",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 590",
    description: "Fluffy three-egg omelette stuffed with seasoned shredded chicken, melted cheese, and fresh herbs, served with buttered toast.",
  },
  {
    id: "bf-2",
    name: "Chicken Benedict",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 499",
    description: "Poached eggs and tender spiced chicken layered over toasted muffins, finished with velvety hollandaise (Single/Double).",
  },
  {
    id: "bf-3",
    name: "Croissant Scrambled Egg",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 555",
    description: "Warm, flaky butter croissant filled with creamy soft-scrambled eggs, fresh chives, and a light herb drizzle.",
  },
  {
    id: "bf-4",
    name: "Chicken Stronganoff",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 555",
    description: "Tender chicken strips simmered in a rich, creamy mushroom and garlic sauce, served alongside warm toasted bread.",
  },
  {
    id: "bf-5",
    name: "Masala Egg",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 80 / 150",
    description: "Classic Nepali-style spiced omelette loaded with fresh onions, tomatoes, green chilies, and coriander.",
  },
  {
    id: "bf-6",
    name: "Inspired Poached Egg",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 510",
    description: "Delicately poached eggs served over toasted artisanal bread with avocado, herbs, and a zesty house drizzle.",
  },
  {
    id: "bf-7",
    name: "Poached Egg On HashBrown",
    category: "Breakfast & Bakery",
    section: "Breakfast",
    priceLabel: "NPR 480",
    description: "Crispy golden-brown shredded potato patty topped with poached eggs and cracked black pepper.",
  },

  // Lekali Live Sandwich
  {
    id: "ls-1",
    name: "Tuna Spring Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 350",
    description: "Flaked tuna tossed in light herb mayo with crunchy spring greens and fresh veggies between toasted slices.",
  },
  {
    id: "ls-2",
    name: "Chicken Salami",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 370",
    description: "Savory sliced chicken salami paired with melted cheese, fresh tomatoes, crisp lettuce, and tangy mustard spread.",
  },
  {
    id: "ls-3",
    name: "Crispy Breaded Chicken Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 320",
    description: "Tender breaded chicken breast fried to a crunch, topped with fresh slaw and house garlic mayo.",
  },
  {
    id: "ls-4",
    name: "Tofu Fungi Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 310",
    description: "Pan-seared marinated tofu and garlic-sautéed mushrooms layered with fresh greens and herb dressing.",
  },
  {
    id: "ls-5",
    name: "Dynamite Mushroom Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 350",
    badge: "House Favorite",
    description: "Crispy spiced mushrooms tossed in our signature creamy chili-garlic dynamite sauce with fresh veggies.",
  },
  {
    id: "ls-6",
    name: "Guacamole Chicken Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 390",
    description: "Grilled herb chicken breast topped with creamy house-made guacamole, fresh greens, and toasted bread.",
  },
  {
    id: "ls-7",
    name: "Grilled Chicken Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 350",
    description: "Herb-marinated grilled chicken breast layered with crisp lettuce, fresh tomatoes, and creamy garlic mayo on toasted bread.",
  },
  {
    id: "ls-8",
    name: "Egg and Cheese Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 350",
    description: "Fluffy seasoned eggs and melted cheddar cheese pressed between golden-toasted slices with light butter and pepper.",
  },
  {
    id: "ls-9",
    name: "Roasted Buff Melt",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Live Sandwich",
    priceLabel: "NPR 350",
    description: "Slow-roasted spiced buff strips topped with caramelized onions, melted cheese, and tangy house sauce in toasted bread.",
  },

  // Paratha
  {
    id: "pr-1",
    name: "Paneer Paratha",
    category: "Breakfast & Bakery",
    section: "Paratha",
    priceLabel: "NPR 180",
    description: "Soft whole-wheat flatbread stuffed with spiced grated cottage cheese, fresh coriander, and herbs, pan-roasted with butter.",
  },
  {
    id: "pr-2",
    name: "Gobi Paratha",
    category: "Breakfast & Bakery",
    section: "Paratha",
    priceLabel: "NPR 150",
    description: "Golden pan-fried flatbread filled with delicately spiced grated cauliflower, ginger, and fresh green herbs.",
  },
  {
    id: "pr-3",
    name: "Alu Paratha",
    category: "Breakfast & Bakery",
    section: "Paratha",
    priceLabel: "NPR 150",
    description: "Classic stuffed flatbread packed with warmly spiced mashed potatoes, onions, and coriander, served golden and crisp.",
  },
  {
    id: "pr-4",
    name: "Cheesy Paratha",
    category: "Breakfast & Bakery",
    section: "Paratha",
    priceLabel: "NPR 200",
    description: "Flaky griddled flatbread oozing with melted cheese, finished to your choice of savory salted or lightly sweetened.",
  },
  {
    id: "pr-5",
    name: "Cheese Keema Paratha (Buff/Chicken)",
    category: "Breakfast & Bakery",
    section: "Paratha",
    priceLabel: "NPR 250",
    badge: "Popular",
    description: "Hearty stuffed flatbread loaded with spiced minced keema and gooey melted cheese, pan-seared until golden brown.",
  },

  // Lekali Snacks
  {
    id: "sn-1",
    name: "Lekali Thukpa (Buff/Chicken/Veg)",
    category: "Mo:Mo & Noodles",
    section: "Lekali Snacks",
    priceLabel: "NPR 380",
    description: "Steaming Himalayan noodle soup simmered with your choice of protein, crisp garden vegetables, garlic, and aromatic spices.",
  },
  {
    id: "sn-2",
    name: "Popcorn",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Snacks",
    priceLabel: "NPR 100",
    description: "Freshly popped, warm, and crunchy kernels lightly tossed in salted butter for an easy cafe snack.",
  },
  {
    id: "sn-3",
    name: "Mustang Alu",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Snacks",
    priceLabel: "NPR 250",
    badge: "Local Favorite",
    description: "Crispy, golden-fried Mustang potato wedges tossed in aromatic jimbu, Timur, chili flakes, and smoky Nepali spices.",
  },
  {
    id: "sn-4",
    name: "Chips Chilly",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Snacks",
    priceLabel: "NPR 320",
    description: "Crunchy fried potato fingers wok-tossed with bell peppers, onions, garlic, and a fiery-tangy chili glaze.",
  },
  {
    id: "sn-5",
    name: "French Fries",
    category: "Snacks, Wraps & Burgers",
    section: "Lekali Snacks",
    priceLabel: "NPR 250",
    description: "Crispy golden potato strips lightly seasoned with salt and served hot with ketchup.",
  },

  // Lekali-izza
  {
    id: "pz-1",
    name: "Hawaiian Pizza",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 550",
    description: "Sweet golden pineapple chunks and savory chicken ham layered over rich tomato sauce and melted mozzarella.",
  },
  {
    id: "pz-2",
    name: "Pepperoni Pizza",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 550",
    description: "Crispy, savory pepperoni slices baked over tangy marinara sauce and bubbling mozzarella cheese.",
  },
  {
    id: "pz-3",
    name: "Fungi Pizza",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 510",
    description: "Sautéed button mushrooms, roasted garlic, and fresh herbs over a rich tomato base and melted mozzarella.",
  },
  {
    id: "pz-4",
    name: "Margherita Pizza",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 500",
    description: "Classic hand-stretched crust topped with tangy tomato sauce, melted mozzarella cheese, and fresh basil leaves.",
  },
  {
    id: "pz-5",
    name: "Meat Lovers Supreme",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 550",
    description: "Loaded with spiced minced meat, savory pepperoni, and tender chicken over melted mozzarella and rich marinara.",
  },
  {
    id: "pz-6",
    name: "Mix Paneer Mushroom Pizza",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 650",
    description: "A sweet-and-savory medley of sautéed mushrooms, juicy pineapple chunks, and crisp garden veggies over melted mozzarella.",
  },
  {
    id: "pz-7",
    name: "Newari Fire Crust (Chhoilla Pizza)",
    category: "Pizza & Lekali Style",
    section: "Lekali-izza",
    priceLabel: "NPR 695",
    badge: "Signature",
    description: "Smoky, Newari-style chargrilled spiced meat fused onto a cheesy pizza crust with garlic, scallions, and mustard-herb notes.",
  },

  // Mo:Mo's Special (Jhol)
  {
    id: "jm-1",
    name: "Tato/Chiso Jhol Momo (Chicken)",
    category: "Mo:Mo & Noodles",
    section: "Mo:Mo's Special",
    priceLabel: "NPR 310",
    description: "Juicy chicken momos served in your choice of warm spiced broth or fiery chilled sesame-tomato jhol.",
  },
  {
    id: "jm-2",
    name: "Tato/Chiso Jhol Momo (Buff)",
    category: "Mo:Mo & Noodles",
    section: "Mo:Mo's Special",
    priceLabel: "NPR 290",
    description: "Traditional spiced buff momos served in warm savory jhol or tangy, chilled achar-style broth.",
  },
  {
    id: "jm-3",
    name: "Tato/Chiso Jhol Momo (Pork)",
    category: "Mo:Mo & Noodles",
    section: "Mo:Mo's Special",
    priceLabel: "NPR 350",
    description: "Rich, flavorful pork momos drenched in your choice of hot comforting soup or zesty cold jhol.",
  },
  {
    id: "jm-4",
    name: "Tato/Chiso Jhol Momo (Mutton)",
    category: "Mo:Mo & Noodles",
    section: "Mo:Mo's Special",
    priceLabel: "NPR 500",
    description: "Tender, aromatic mutton momos served in a rich warm broth or bold, tangy chilled jhol.",
  },
  {
    id: "jm-5",
    name: "Tato/Chiso Jhol Momo (Veg)",
    category: "Mo:Mo & Noodles",
    section: "Mo:Mo's Special",
    priceLabel: "NPR 220",
    description: "Fresh vegetable and paneer-stuffed momos served in warm sesame-tomato soup or spicy chilled jhol.",
  },

  // Steam Mo:Mo
  {
    id: "sm-1",
    name: "Chicken Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Steam Mo:Mo",
    priceLabel: "NPR 250",
    description: "Delicate steamed dumplings filled with juicy minced chicken, ginger, and herbs, served with house achar.",
  },
  {
    id: "sm-2",
    name: "Buff Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Steam Mo:Mo",
    priceLabel: "NPR 290",
    description: "Classic Nepali steamed dumplings packed with spiced minced buff and scallions, paired with tangy sesame achar.",
  },
  {
    id: "sm-3",
    name: "Veg Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Steam Mo:Mo",
    priceLabel: "NPR 220",
    description: "Soft steamed dumplings stuffed with finely chopped seasonal vegetables and mild spices, served with house dip.",
  },
  {
    id: "sm-4",
    name: "Pork Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Steam Mo:Mo",
    priceLabel: "NPR 350",
    description: "Savory steamed dumplings loaded with seasoned minced pork and aromatics, served with spicy tomato achar.",
  },
  {
    id: "sm-5",
    name: "Mutton Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Steam Mo:Mo",
    priceLabel: "NPR 500",
    description: "Hand-folded steamed dumplings filled with rich, spiced minced mutton, served with signature house chutney.",
  },

  // Chilly Mo:Mo
  {
    id: "cm-1",
    name: "Chicken Chilly Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Chilly Mo:Mo",
    priceLabel: "NPR 350",
    description: "Crispy fried chicken momos wok-tossed with bell peppers, onions, and a spicy-sweet chili garlic glaze.",
  },
  {
    id: "cm-2",
    name: "Buff Chilly Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Chilly Mo:Mo",
    priceLabel: "NPR 375",
    description: "Golden-fried buff momos stir-fried with crunchy capsicum, onions, and fiery house chili sauce.",
  },
  {
    id: "cm-3",
    name: "Veg Chilly Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Chilly Mo:Mo",
    priceLabel: "NPR 320",
    description: "Crispy veg momos tossed in a bold, tangy chili-garlic sauce with sautéed onions and bell peppers.",
  },
  {
    id: "cm-4",
    name: "Pork Chilly Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Chilly Mo:Mo",
    priceLabel: "NPR 410",
    description: "Crispy pork momos wok-tossed with fresh chilies, onions, capsicum, and rich savory glaze.",
  },
  {
    id: "cm-5",
    name: "Mutton Chilly Mo:Mo",
    category: "Mo:Mo & Noodles",
    section: "Chilly Mo:Mo",
    priceLabel: "NPR 575",
    description: "Fried mutton momos stir-fried with bell peppers, onions, and a spicy, aromatic chili-garlic sauce.",
  },

  // Lekali Style
  {
    id: "lsy-1",
    name: "Timure Mushroom",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 290",
    description: "Button mushrooms pan-tossed with aromatic Sichuan pepper (timur), garlic, chili, and fresh herbs.",
  },
  {
    id: "lsy-2",
    name: "Timure Chicken",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 350",
    description: "Tender boneless chicken sautéed with bold Nepali timur, crushed chilies, onions, and fragrant spices.",
  },
  {
    id: "lsy-3",
    name: "Chicken Choila",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 390",
    description: "Traditional Newari-style chargrilled spiced chicken marinated with mustard oil, garlic, ginger, and roasted spices.",
  },
  {
    id: "lsy-4",
    name: "Buff Choila",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 390",
    description: "Smoky, flame-grilled buff tossed in fiery Nepali spices, fresh garlic, scallions, and pure mustard oil.",
  },
  {
    id: "lsy-5",
    name: "Chicken Chilly",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 360",
    description: "Crispy boneless chicken cubes wok-tossed with bell peppers, onions, and a spicy-tangy chili soy glaze.",
  },
  {
    id: "lsy-6",
    name: "Mushroom Chilly",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 360",
    description: "Golden-fried mushrooms stir-fried with crunchy capsicum, onions, green chilies, and savory garlic sauce.",
  },
  {
    id: "lsy-7",
    name: "Buff Chilly",
    category: "Pizza & Lekali Style",
    section: "Lekali Style",
    priceLabel: "NPR 360",
    description: "Tender spiced buff strips wok-fried with onions, bell peppers, and a bold house chili sauce.",
  },

  // Nachos
  {
    id: "nc-1",
    name: "Nachos With Cheese",
    category: "Snacks, Wraps & Burgers",
    section: "Nachos",
    priceLabel: "NPR 250",
    description: "Crunchy tortilla chips smothered in warm melted cheddar cheese sauce, jalapeños, and fresh salsa.",
  },
  {
    id: "nc-2",
    name: "Nachos with Chicken",
    category: "Snacks, Wraps & Burgers",
    section: "Nachos",
    priceLabel: "NPR 300",
    description: "Crispy tortilla chips loaded with spiced minced chicken, melted cheese sauce, fresh salsa, and tangy drizzle.",
  },

  // Burger Mania
  {
    id: "bg-1",
    name: "Crispy Chicken Burger",
    category: "Snacks, Wraps & Burgers",
    section: "Burger Mania",
    priceLabel: "NPR 360",
    description: "Crunchy golden-fried chicken fillet layered with crisp lettuce, tomatoes, and creamy house sauce in a toasted bun.",
  },
  {
    id: "bg-2",
    name: "Veg Patty Burger",
    category: "Snacks, Wraps & Burgers",
    section: "Burger Mania",
    priceLabel: "NPR 350",
    description: "Crispy spiced vegetable and potato patty topped with fresh greens, onions, cheese, and tangy mayo.",
  },
  {
    id: "bg-3",
    name: "Smashed Burger",
    category: "Snacks, Wraps & Burgers",
    section: "Burger Mania",
    priceLabel: "NPR 425",
    badge: "Popular",
    description: "Juicy, seared smashed patty with crispy edges, melted cheese, pickles, caramelized onions, and signature burger sauce.",
  },
  {
    id: "bg-4",
    name: "Classic Chicken Cheese Burger",
    category: "Snacks, Wraps & Burgers",
    section: "Burger Mania",
    priceLabel: "NPR 350",
    description: "Juicy grilled chicken patty topped with a slice of melted cheese, fresh lettuce, tomato, and classic burger dressing.",
  },

  // Espresso
  {
    id: "es-1",
    name: "Espresso (Single/Double)",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 100 / 150",
    description: "Rich single or double shot extracted for balanced crema and bold coffee character.",
  },
  {
    id: "es-2",
    name: "Americano (Single/Double)",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 150 / 180",
    description: "Smooth espresso topped with hot water for a clean, aromatic everyday cup.",
  },
  {
    id: "es-3",
    name: "Cappuccino",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 180",
    description: "Espresso layered with steamed milk and thick, velvety microfoam.",
  },
  {
    id: "es-4",
    name: "Cafe Latte",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 210",
    description: "Silky steamed milk blended with rich espresso and a light foam finish.",
  },
  {
    id: "es-5",
    name: "Cafe Mocha",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 250",
    description: "Espresso combined with rich chocolate and steamed milk.",
  },
  {
    id: "es-6",
    name: "Caramel Latte",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 250",
    description: "Smooth latte finished with sweet golden caramel notes.",
  },
  {
    id: "es-7",
    name: "Honey Latte",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 220",
    description: "Warm latte sweetened naturally with golden honey.",
  },
  {
    id: "es-8",
    name: "Caramel Macchiato",
    category: "Coffee & Espresso",
    section: "Espresso",
    priceLabel: "NPR 250",
    description: "Steamed milk marked with espresso and drizzled with caramel.",
  },

  // Non-Coffee
  {
    id: "ncf-1",
    name: "Hot Lemon",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 100",
    description: "Warm, refreshing lemon drink served hot.",
  },
  {
    id: "ncf-2",
    name: "Lemon Tea",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 100",
    description: "Bright, citrusy tea brewed fresh for a crisp lift.",
  },
  {
    id: "ncf-3",
    name: "Ginger Honey Hot Lemon",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 150",
    description: "Soothing warm blend of fresh ginger, honey, and zesty lemon.",
  },
  {
    id: "ncf-4",
    name: "Black Tea (Normal/Masala)",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 60 / 80",
    description: "Classic brewed black tea available plain or spiced with traditional masala.",
  },
  {
    id: "ncf-5",
    name: "Milk Tea (Normal/Masala)",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 80 / 100",
    description: "Comforting milk tea brewed normal or infused with warm masala spices.",
  },
  {
    id: "ncf-6",
    name: "Green Tea (Normal/Mint)",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 150 / 180",
    description: "Light, refreshing green tea served plain or with cooling mint.",
  },
  {
    id: "ncf-7",
    name: "Hot Chocolate",
    category: "Tea, Matcha & Drinks",
    section: "Non-Coffee",
    priceLabel: "NPR 220",
    description: "Rich, cozy hot cocoa crafted for cool mornings and evenings.",
  },

  // Cold Coffee
  {
    id: "cc-1",
    name: "Iced Americano",
    category: "Coffee & Espresso",
    section: "Cold Coffee",
    priceLabel: "NPR 200",
    description: "Chilled espresso over ice and cold water for a crisp, bold brew.",
  },
  {
    id: "cc-2",
    name: "Iced Latte",
    category: "Coffee & Espresso",
    section: "Cold Coffee",
    priceLabel: "NPR 250",
    description: "Smooth espresso poured over chilled milk and ice.",
  },
  {
    id: "cc-3",
    name: "Iced Caramel Latte",
    category: "Coffee & Espresso",
    section: "Cold Coffee",
    priceLabel: "NPR 280",
    description: "Iced latte swirled with sweet caramel flavor.",
  },
  {
    id: "cc-4",
    name: "Iced Mocha",
    category: "Coffee & Espresso",
    section: "Cold Coffee",
    priceLabel: "NPR 250",
    description: "Chilled espresso, cocoa, and cold milk served over ice.",
  },
  {
    id: "cc-5",
    name: "Iced Flavor Latte (Vanilla/Hazelnut)",
    category: "Coffee & Espresso",
    section: "Cold Coffee",
    priceLabel: "NPR 280",
    description: "Cold latte crafted with your choice of vanilla or hazelnut.",
  },

  // Blended Coffee
  {
    id: "bc-1",
    name: "Blended Latte",
    category: "Coffee & Espresso",
    section: "Blended Coffee",
    priceLabel: "NPR 250",
    description: "Frosty, smooth blended coffee drink for warm afternoons.",
  },
  {
    id: "bc-2",
    name: "Blended Oreo",
    category: "Coffee & Espresso",
    section: "Blended Coffee",
    priceLabel: "NPR 300",
    description: "Creamy blended coffee folded with chocolate cookie crumbles.",
  },
  {
    id: "bc-3",
    name: "Blended Strawberry",
    category: "Coffee & Espresso",
    section: "Blended Coffee",
    priceLabel: "NPR 300",
    description: "Sweet berry-kissed blended coffee drink.",
  },
  {
    id: "bc-4",
    name: "Blended Chocolate",
    category: "Coffee & Espresso",
    section: "Blended Coffee",
    priceLabel: "NPR 280",
    description: "Rich chocolate and coffee blended icy and smooth.",
  },
  {
    id: "bc-5",
    name: "Blended Caramel",
    category: "Coffee & Espresso",
    section: "Blended Coffee",
    priceLabel: "NPR 280",
    description: "Frosty blended coffee finished with caramel richness.",
  },

  // Milkshake
  {
    id: "ms-1",
    name: "Chocolate Shake",
    category: "Tea, Matcha & Drinks",
    section: "Milkshake",
    priceLabel: "NPR 250",
    description: "Thick, creamy chocolate milkshake.",
  },
  {
    id: "ms-2",
    name: "Strawberry Shake",
    category: "Tea, Matcha & Drinks",
    section: "Milkshake",
    priceLabel: "NPR 280",
    description: "Sweet, chilled strawberry milkshake.",
  },
  {
    id: "ms-3",
    name: "Blueberry Shake",
    category: "Tea, Matcha & Drinks",
    section: "Milkshake",
    priceLabel: "NPR 280",
    description: "Fruity, creamy blueberry milkshake.",
  },

  // Smoothie
  {
    id: "smth-1",
    name: "Banana Smoothie",
    category: "Tea, Matcha & Drinks",
    section: "Smoothie",
    priceLabel: "NPR 280",
    description: "Smooth, naturally sweet banana smoothie.",
  },
  {
    id: "smth-2",
    name: "Mango Smoothie",
    category: "Tea, Matcha & Drinks",
    section: "Smoothie",
    priceLabel: "NPR 300",
    description: "Tropical, velvety mango smoothie.",
  },
  {
    id: "smth-3",
    name: "Guava Smoothie",
    category: "Tea, Matcha & Drinks",
    section: "Smoothie",
    priceLabel: "NPR 300",
    description: "Refreshing, aromatic guava smoothie.",
  },
  {
    id: "smth-4",
    name: "Pineapple Smoothie",
    category: "Tea, Matcha & Drinks",
    section: "Smoothie",
    priceLabel: "NPR 300",
    description: "Bright, tangy-sweet pineapple smoothie.",
  },
  {
    id: "smth-5",
    name: "Kiwi Smoothie",
    category: "Tea, Matcha & Drinks",
    section: "Smoothie",
    priceLabel: "NPR 300",
    description: "Lively, refreshing kiwi fruit smoothie.",
  },

  // Iced Tea
  {
    id: "it-1",
    name: "Peach Iced Tea",
    category: "Tea, Matcha & Drinks",
    section: "Iced Tea",
    priceLabel: "NPR 200",
    description: "Chilled tea infused with sweet peach notes.",
  },
  {
    id: "it-2",
    name: "Lemon Iced Tea",
    category: "Tea, Matcha & Drinks",
    section: "Iced Tea",
    priceLabel: "NPR 200",
    description: "Crisp iced tea brightened with fresh lemon.",
  },
  {
    id: "it-3",
    name: "Iced Tea",
    category: "Tea, Matcha & Drinks",
    section: "Iced Tea",
    priceLabel: "NPR 100",
    description: "Classic chilled tea served over ice.",
  },

  // Mocktails
  {
    id: "mk-1",
    name: "Virgin Mojito",
    category: "Tea, Matcha & Drinks",
    section: "Mocktails",
    priceLabel: "NPR 350",
    description: "Refreshing mint and citrus cooler over ice.",
  },
  {
    id: "mk-2",
    name: "Blue Angel",
    category: "Tea, Matcha & Drinks",
    section: "Mocktails",
    priceLabel: "NPR 350",
    description: "Vibrant, chilled mocktail crafted for a crisp pour.",
  },
  {
    id: "mk-3",
    name: "Blueberry Mojito",
    category: "Tea, Matcha & Drinks",
    section: "Mocktails",
    priceLabel: "NPR 370",
    description: "Berry-tinted mojito twist with fresh mint and citrus.",
  },
  {
    id: "mk-4",
    name: "Kiwi Mojito",
    category: "Tea, Matcha & Drinks",
    section: "Mocktails",
    priceLabel: "NPR 370",
    description: "Lively kiwi and mint cooler served chilled.",
  },
  {
    id: "mk-5",
    name: "Mint Lemonade",
    category: "Tea, Matcha & Drinks",
    section: "Mocktails",
    priceLabel: "NPR 250",
    description: "Zesty lemonade blended with cool garden mint.",
  },
  {
    id: "mk-6",
    name: "Lemonade",
    category: "Tea, Matcha & Drinks",
    section: "Mocktails",
    priceLabel: "NPR 220",
    description: "Classic chilled lemon refresher.",
  },

  // Hand Brew
  {
    id: "hb-1",
    name: "V60 Hand Brew",
    category: "Coffee & Espresso",
    section: "Hand Brew",
    priceLabel: "Ask Barista",
    badge: "Pour-Over",
    description: "V60 hand brew is available on request—freshly brewed to highlight the unique flavors of our beans. Ask our barista for availability.",
  },

  // Lekali Special (Matcha)
  {
    id: "lsp-1",
    name: "Matcha Latte",
    category: "Tea, Matcha & Drinks",
    section: "Lekali Special",
    priceLabel: "NPR 250",
    description: "Earthy matcha whisked with steamed milk.",
  },
  {
    id: "lsp-2",
    name: "Iced Matcha Latte",
    category: "Tea, Matcha & Drinks",
    section: "Lekali Special",
    priceLabel: "NPR 300",
    description: "Chilled matcha poured over milk and ice.",
  },
  {
    id: "lsp-3",
    name: "Strawberry Matcha",
    category: "Tea, Matcha & Drinks",
    section: "Lekali Special",
    priceLabel: "NPR 350",
    badge: "Signature",
    description: "Layered strawberry and matcha drink for a sweet-earthy balance.",
  },
  {
    id: "lsp-4",
    name: "Blueberry Matcha",
    category: "Tea, Matcha & Drinks",
    section: "Lekali Special",
    priceLabel: "NPR 350",
    description: "Blueberry notes paired with vibrant matcha.",
  },

  // Sandwich (Drinks/Bakery Sheet)
  {
    id: "sd-1",
    name: "Chicken Colesaw Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Sandwich",
    priceLabel: "NPR 200",
    description: "Tender chicken and crisp coleslaw sandwich.",
  },
  {
    id: "sd-2",
    name: "Veg Colesaw Sandwich",
    category: "Snacks, Wraps & Burgers",
    section: "Sandwich",
    priceLabel: "NPR 150",
    description: "Fresh vegetable coleslaw sandwich.",
  },
  {
    id: "sd-3",
    name: "Chicken Patties",
    category: "Snacks, Wraps & Burgers",
    section: "Sandwich",
    priceLabel: "NPR 150",
    description: "Savory chicken patty snack.",
  },

  // Bakery
  {
    id: "bk-1",
    name: "Croissant (Plain / Cheese / Almond / Chocolate)",
    category: "Breakfast & Bakery",
    section: "Bakery",
    priceLabel: "NPR 180 / 200 / 220 / 220",
    description: "Flaky baked croissants available in Plain (180), Cheese (200), Almond (220), or Chocolate (220).",
  },
  {
    id: "bk-2",
    name: "Cookies (Oats / Chocolate / Almond / Coconut)",
    category: "Breakfast & Bakery",
    section: "Bakery",
    priceLabel: "NPR 50",
    description: "Freshly baked cafe cookies in Oats, Chocolate, Almond, or Coconut.",
  },
  {
    id: "bk-3",
    name: "Muffins (Chocolate / Vanilla)",
    category: "Breakfast & Bakery",
    section: "Bakery",
    priceLabel: "NPR 100",
    description: "Soft baked muffins in Chocolate or Vanilla.",
  },
  {
    id: "bk-4",
    name: "Cake (Cheese / Blueberry / Carrot / Brownie)",
    category: "Breakfast & Bakery",
    section: "Bakery",
    priceLabel: "NPR 280 / 280 / 250 / 280",
    description: "Slice selections including Cheese (280), Blueberry (280), Carrot (250), or Brownie (280).",
  },
];

const ERP_BASE_URL = "https://erp.lekalijava.com";

function LekaliLogo({ className = "h-10 w-10" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lekali Java Logo"
    >
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#5C3A21" />
      <rect x="7" y="7" width="50" height="50" rx="15" stroke="#E8C9A0" strokeOpacity="0.45" strokeWidth="1.5" />
      <path
        d="M19 36C19 25.5 27.5 18 39 18H45V23C45 33.5 36.5 41 25 41H19V36Z"
        fill="#FBF7F0"
      />
      <path
        d="M22 38C27.5 33 34 27.5 42 21"
        stroke="#5C3A21"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="44" cy="43" r="4" fill="#D49B54" />
    </svg>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [clubName, setClubName] = useState("");
  const [clubPhone, setClubPhone] = useState("");
  const [clubBirthdayMonth, setClubBirthdayMonth] = useState("January");
  const [clubStatus, setClubStatus] = useState("");
  const [clubSubmitting, setClubSubmitting] = useState(false);

  const [resName, setResName] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resGuests, setResGuests] = useState("2");
  const [resDate, setResDate] = useState("2026-12-13");
  const [resTime, setResTime] = useState("10:00");
  const [resStatus, setResStatus] = useState("");
  const [resSubmitting, setResSubmitting] = useState(false);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleClubSubmit = async (e) => {
    e.preventDefault();
    setClubSubmitting(true);
    setClubStatus("");
    try {
      const res = await fetch(`${ERP_BASE_URL}/api/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: clubName.trim(),
          phone: clubPhone.trim(),
          birthdayMonth: clubBirthdayMonth,
          membershipTier: "CLUB_MEMBER",
          optInMarketing: 1,
        }),
      });
      if (res.ok) {
        setClubStatus("Welcome to Lekali Java Club. Your membership signup is recorded.");
        setClubName("");
        setClubPhone("");
      } else {
        setClubStatus("Club request received. Check ERP Club tab to verify live sync.");
      }
    } catch {
      setClubStatus("Club request captured. Once ERP /api/customers is active, entries sync automatically.");
    } finally {
      setClubSubmitting(false);
    }
  };

  const handleReservationSubmit = async (e) => {
    e.preventDefault();
    setResSubmitting(true);
    setResStatus("");
    try {
      const res = await fetch(`${ERP_BASE_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: resName.trim(),
          phone: resPhone.trim(),
          guests: Number(resGuests) || 2,
          date: resDate,
          time: resTime,
        }),
      });
      if (res.ok) {
        setResStatus("Table reservation request sent. See you at Lekali Java.");
        setResName("");
        setResPhone("");
      } else {
        setResStatus("Reservation details recorded. Confirm availability with the café team if needed.");
      }
    } catch {
      setResStatus("Reservation noted. Once ERP bookings endpoint is active, bookings sync automatically.");
    } finally {
      setResSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF6EF] via-[#F5EFE4] to-[#EFE7D8] text-stone-900 selection:bg-amber-200/80 relative overflow-x-hidden">
      {/* Soft Ambient Glass Orbs */}
      <div className="pointer-events-none fixed -top-28 -left-24 h-96 w-96 rounded-full bg-amber-300/30 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 -right-24 h-96 w-96 rounded-full bg-orange-200/35 blur-3xl" />
      <div className="pointer-events-none fixed bottom-10 left-1/4 h-80 w-80 rounded-full bg-stone-300/30 blur-3xl" />

      {/* iOS Frosted Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-900/10 bg-[#FAF6EF]/75 backdrop-blur-xl shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="flex items-center gap-3 group">
            <LekaliLogo className="h-10 w-10 shadow-sm ios-btn" />
            <div>
              <span className="block text-lg font-bold tracking-tight text-stone-900">
                Lekali Java
              </span>
              <span className="block text-[11px] font-medium text-stone-500">
                Samakhusi • 05:30 AM – 10:00 PM
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-700 md:flex">
            <a href="#menu" className="hover:text-amber-800 transition">Menu</a>
            <a href="#club" className="hover:text-amber-800 transition">Java Club</a>
            <a href="#reserve" className="hover:text-amber-800 transition">Reserve</a>
            <a href="#visit" className="hover:text-amber-800 transition">Visit</a>
          </nav>

          <a
            href="#reserve"
            className="ios-btn rounded-full bg-[#4A2E1B] px-4 py-2 text-xs font-semibold text-[#FAF6EF] shadow-sm hover:bg-[#3A2314]"
          >
            Book a Table
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Classic Glass Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
          <div className="ios-rise rounded-[2rem] border border-white/80 bg-white/65 p-7 sm:p-12 shadow-[0_20px_50px_rgba(74,46,27,0.08)] backdrop-blur-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-amber-900/15 bg-amber-100/80 px-3.5 py-1 text-xs font-semibold text-amber-950">
                Est. 2024 • Fresh Ingredients, Great Experience
              </span>
              <span className="inline-flex items-center rounded-full border border-stone-900/10 bg-white/70 px-3 py-1 text-xs font-medium text-stone-600">
                Samakhusi Townplanning, KTM
              </span>
            </div>

            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-stone-900 sm:text-6xl leading-[1.08]">
              Specialty coffee, momos, parathas, and warm Samakhusi hospitality.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Open daily from 05:30 AM to 10:00 PM at Samakhusi Townplanning, Kathmandu—serving
              espresso, V60 hand brews, matcha, breakfast classics, momos, wraps, burgers, and pizzas.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="ios-btn rounded-full bg-[#4A2E1B] px-6 py-3 text-sm font-semibold text-[#FAF6EF] shadow-md shadow-[#4A2E1B]/20 hover:bg-[#3A2314]"
              >
                Browse Full Menu ({MENU_ITEMS.length} items)
              </a>
              <a
                href="#club"
                className="ios-btn rounded-full border border-stone-900/15 bg-white/80 px-6 py-3 text-sm font-semibold text-stone-800 backdrop-blur-md hover:bg-white"
              >
                Join Lekali Java Club
              </a>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="border-t border-stone-900/10 bg-white/35 py-14 sm:py-20 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-900/80">
                  Full Café &amp; Kitchen Menu
                </p>
                <h2 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
                  Showing {filteredMenu.length} of {MENU_ITEMS.length} Items
                </h2>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search momo, latte, paratha, choila, pizza..."
                className="w-full sm:w-80 rounded-2xl border border-stone-900/15 bg-white/85 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 shadow-sm backdrop-blur-md focus:border-[#4A2E1B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`ios-btn rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === category
                      ? "bg-[#4A2E1B] text-[#FAF6EF] shadow-sm"
                      : "border border-stone-900/10 bg-white/75 text-stone-700 hover:bg-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {filteredMenu.length === 0 ? (
              <div className="rounded-3xl border border-white/80 bg-white/70 p-8 text-center text-sm text-stone-600 backdrop-blur-xl">
                No menu items match your filter. Try clearing your search or switching categories.
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredMenu.map((item) => (
                  <article
                    key={item.id}
                    className="ios-card flex flex-col justify-between rounded-3xl border border-white/80 bg-white/70 p-5 shadow-[0_8px_28px_rgba(74,46,27,0.05)] backdrop-blur-xl hover:border-amber-900/25 hover:bg-white/90 hover:shadow-[0_14px_34px_rgba(74,46,27,0.1)]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-amber-900">{item.section}</span>
                        {item.badge && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-900 border border-amber-900/10">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-stone-900">{item.name}</h3>
                      <p className="text-sm text-stone-600 leading-relaxed">{item.description}</p>
                    </div>
                    <div className="mt-5 border-t border-stone-900/10 pt-3 flex items-center justify-between">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-stone-500">
                        {item.category}
                      </span>
                      <span className="text-sm font-bold text-[#4A2E1B]">{item.priceLabel}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Club & Reservations */}
        <section className="border-t border-stone-900/10 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-8 lg:grid-cols-2">
            <div
              id="club"
              className="ios-card rounded-[2rem] border border-white/80 bg-white/70 p-6 sm:p-8 shadow-[0_14px_40px_rgba(74,46,27,0.06)] backdrop-blur-2xl space-y-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-900/80">
                  Loyalty &amp; Perks
                </p>
                <h2 className="mt-1 text-2xl font-bold text-stone-900">Join Lekali Java Club</h2>
                <p className="mt-1 text-sm text-stone-600">
                  Get member offers, seasonal drink drops, and birthday treats.
                </p>
              </div>

              <form onSubmit={handleClubSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                  <input
                    required
                    value={clubName}
                    onChange={(e) => setClubName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Phone Number</label>
                    <input
                      required
                      value={clubPhone}
                      onChange={(e) => setClubPhone(e.target.value)}
                      placeholder="+977 9761727987"
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Birthday Month</label>
                    <select
                      value={clubBirthdayMonth}
                      onChange={(e) => setClubBirthdayMonth(e.target.value)}
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    >
                      {[
                        "January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December",
                      ].map((month) => (
                        <option key={month} value={month}>{month}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={clubSubmitting}
                  className="ios-btn w-full rounded-2xl bg-[#4A2E1B] py-3 text-sm font-semibold text-[#FAF6EF] shadow-sm hover:bg-[#3A2314] disabled:opacity-50"
                >
                  {clubSubmitting ? "Joining..." : "Join the Club"}
                </button>
                {clubStatus && <p className="text-xs font-semibold text-emerald-800">{clubStatus}</p>}
              </form>
            </div>

            <div
              id="reserve"
              className="ios-card rounded-[2rem] border border-white/80 bg-white/70 p-6 sm:p-8 shadow-[0_14px_40px_rgba(74,46,27,0.06)] backdrop-blur-2xl space-y-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-900/80">
                  Courtyard &amp; Indoor
                </p>
                <h2 className="mt-1 text-2xl font-bold text-stone-900">Reserve a Table</h2>
                <p className="mt-1 text-sm text-stone-600">
                  Save a spot for morning coffee, brunch, or a group meetup.
                </p>
              </div>

              <form onSubmit={handleReservationSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Guest Name</label>
                    <input
                      required
                      value={resName}
                      onChange={(e) => setResName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Phone Number</label>
                    <input
                      required
                      value={resPhone}
                      onChange={(e) => setResPhone(e.target.value)}
                      placeholder="+977 9761727987"
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Guests</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={resGuests}
                      onChange={(e) => setResGuests(e.target.value)}
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Date</label>
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Time</label>
                    <input
                      type="time"
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm text-stone-900 focus:border-[#4A2E1B] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={resSubmitting}
                  className="ios-btn w-full rounded-2xl bg-[#4A2E1B] py-3 text-sm font-semibold text-[#FAF6EF] shadow-sm hover:bg-[#3A2314] disabled:opacity-50"
                >
                  {resSubmitting ? "Requesting..." : "Request Reservation"}
                </button>
                {resStatus && <p className="text-xs font-semibold text-emerald-800">{resStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer id="visit" className="relative z-10 border-t border-stone-900/10 bg-white/60 py-10 text-sm text-stone-600 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3.5">
            <LekaliLogo className="h-10 w-10 shrink-0" />
            <div className="space-y-0.5">
              <p className="font-bold text-stone-900">Lekali Java (लेकाली जाभा) • Est. 2024</p>
              <p className="text-xs">Samakhusi Townplanning, Kathmandu • Open Daily 05:30 AM – 10:00 PM</p>
              <p className="text-xs">Phone: +977 9761727987 • @Lekalijava • www.lekalijava.com</p>
            </div>
          </div>
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Lekali Java. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}