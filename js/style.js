


var meals = [
  {
    img: "img/imgi_2_photo-1529692236671-f1f6cf9683ba.jpg",
    alt: "BBQ Pulled Pork",
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    difficulty: "Easy",
    category: "American",
    rating: 4.7,
    reviews: "(412 reviews)",
    prepTime: "15 min",
    cookTime: "240 min",
    servings: "4 people",
    noteTitle: "Extended Preparation Time",
    noteDescription: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "1kg pork shoulder" },
      { item: "1 cup BBQ sauce" },
      { item: "1/2 cup apple cider vinegar" },
      { item: "2 tablespoons brown sugar" },
      { item: "1 tablespoon paprika" },
      { item: "1 tablespoon garlic powder" },
      { item: "Burger buns" },
      { item: "Coleslaw for serving" }
    ],
    instructions: [
      { item: "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder." },
      { item: "Place pork in slow cooker with apple cider vinegar and 1/2 cup water." },
      { item: "Cook on low for 8 hours or high for 4 hours until meat is very tender." },
      { item: "Remove pork and shred with two forks. Discard excess fat." },
      { item: "Return shredded pork to slow cooker, mix with BBQ sauce." },
      { item: "Serve on toasted buns with coleslaw on top." }
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "48g",
      carbohydrates: "52g",
      fat: "22g",
      fiber: "3g",
      sodium: "1180mg"
    },
    chefTips: [
      { item: "Use pork shoulder for best results - it stays moist" },
      { item: "Let pork rest before shredding for juicier meat" },
      { item: "Make your own BBQ sauce for better flavor" },
      { item: "Leftovers freeze well for up to 3 months" }
    ]
  },

  {
    img: "img/imgi_2_photo-1603133872878-684f208fb84b.jpg",
    alt: "Chicken Stir-Fry",
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    category: "Asian",
    rating: 4.5,
    reviews: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    noteTitle: "Quick Meal",
    noteDescription: "This recipe is perfect for a busy weeknight dinner!",
    ingredients: [
      { item: "500g chicken breast, sliced" },
      { item: "2 bell peppers, sliced" },
      { item: "1 broccoli head, florets" },
      { item: "2 carrots, julienned" },
      { item: "3 tablespoons soy sauce" },
      { item: "2 tablespoons oyster sauce" },
      { item: "1 tablespoon sesame oil" },
      { item: "2 cloves garlic, minced" },
      { item: "Fresh ginger, grated" }
    ],
    instructions: [
      { item: "Mix soy sauce, oyster sauce, and sesame oil for the sauce." },
      { item: "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside." },
      { item: "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds." },
      { item: "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes." },
      { item: "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes." },
      { item: "Serve immediately over steamed rice or noodles." }
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbohydrates: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg"
    },
    chefTips: [
      { item: "Cut all ingredients before starting to cook" },
      { item: "Keep heat high for authentic stir-fry texture" },
      { item: "Don't overcrowd the wok or vegetables will steam" },
      { item: "Add cashews or peanuts for extra crunch" }
    ]
  },

  {
    img: "img/imgi_2_photo-1633504581786-316c8002b1b9.jpg",
    alt: "Shrimp Scampi",
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    difficulty: "Easy",
    category: "Seafood",
    rating: 4.8,
    reviews: "(356 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    noteTitle: "Quick & Elegant",
    noteDescription: "A restaurant-quality meal that you can whip up in under 30 minutes!",
    ingredients: [
      { item: "400g large shrimp, peeled" },
      { item: "300g linguine pasta" },
      { item: "6 cloves garlic, minced" },
      { item: "1/2 cup white wine" },
      { item: "4 tablespoons butter" },
      { item: "2 tablespoons olive oil" },
      { item: "Fresh parsley, chopped" },
      { item: "Lemon juice and zest" },
      { item: "Red pepper flakes" }
    ],
    instructions: [
      { item: "Cook linguine according to package directions. Reserve 1 cup pasta water." },
      { item: "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute." },
      { item: "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside." },
      { item: "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice." },
      { item: "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed." },
      { item: "Garnish with parsley, lemon zest, and serve immediately." }
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbohydrates: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg"
    },
    chefTips: [
      { item: "Don't overcook shrimp - they cook very quickly" },
      { item: "Use good quality white wine for best flavor" },
      { item: "Toss pasta in sauce for maximum flavor absorption" },
      { item: "Add extra lemon for bright, fresh taste" }
    ]
  },

  {
    img: "img/imgi_2_photo-1568901346375-23c9450c58cd.jpg",
    alt: "Classic Beef Burger",
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    difficulty: "Easy",
    category: "American",
    rating: 4.6,
    reviews: "(421 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    noteTitle: "Perfect Grill Tip",
    noteDescription: "For the juiciest burger, avoid pressing down on the patties while cooking!",
    ingredients: [
      { item: "500g ground beef (80/20)" },
      { item: "4 burger buns" },
      { item: "4 slices cheddar cheese" },
      { item: "Lettuce leaves" },
      { item: "Tomato slices" },
      { item: "Red onion, sliced" },
      { item: "Pickles" },
      { item: "Burger sauce or condiments" }
    ],
    instructions: [
      { item: "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center." },
      { item: "Season patties generously with salt and pepper on both sides." },
      { item: "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium." },
      { item: "Add cheese slices in the last minute of cooking and cover to melt." },
      { item: "Toast burger buns lightly on the grill or in a pan." },
      { item: "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce." }
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbohydrates: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg"
    },
    chefTips: [
      { item: "Don't press down on burgers while cooking - keeps them juicy" },
      { item: "Make indent in center to prevent burger from puffing up" },
      { item: "Let patties rest for 2-3 minutes before serving" },
      { item: "Toast buns for better texture and flavor" }
    ]
  },

  {
    img: "img/imgi_2_photo-1546793665-c74683f339c1.jpg",
    alt: "Caesar Salad",
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    difficulty: "Easy",
    category: "Mediterranean",
    rating: 4.4,
    reviews: "(198 reviews)",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    noteTitle: "Fresh & Crisp",
    noteDescription: "The key to a great Caesar salad is using cold, crisp lettuce and dressing it right before serving!",
    ingredients: [
      { item: "1 large romaine lettuce" },
      { item: "1/2 cup Caesar dressing" },
      { item: "1/2 cup parmesan cheese, shaved" },
      { item: "1 cup croutons" },
      { item: "2 anchovy fillets (optional)" },
      { item: "Lemon wedges" },
      { item: "Black pepper" }
    ],
    instructions: [
      { item: "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces." },
      { item: "Place lettuce in a large salad bowl." },
      { item: "Add Caesar dressing and toss until evenly coated." },
      { item: "Add croutons and half the parmesan cheese. Toss gently." },
      { item: "Top with remaining parmesan shavings and anchovies if using." },
      { item: "Serve immediately with lemon wedges and fresh black pepper." }
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbohydrates: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    chefTips: [
      { item: "Use cold, crisp lettuce for best texture" },
      { item: "Make homemade croutons for better flavor" },
      { item: "Add grilled chicken for a complete meal" },
      { item: "Don't dress salad until ready to serve" }
    ]
  },

  {
    img: "img/imgi_2_photo-1546069901-eacef0df6022.jpg",
    alt: "Teriyaki Chicken Bowl",
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    difficulty: "Easy",
    category: "Asian",
    rating: 4.7,
    reviews: "(367 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "2 people",
    noteTitle: "Quick & Flavorful",
    noteDescription: "A perfect balance of sweet teriyaki glaze and fresh steamed veggies over a warm bed of rice.",
    ingredients: [
      { item: "400g chicken thighs, sliced" },
      { item: "1/2 cup teriyaki sauce" },
      { item: "2 cups cooked rice" },
      { item: "1 broccoli head, florets" },
      { item: "1 carrot, julienned" },
      { item: "Sesame seeds" },
      { item: "Green onions, sliced" },
      { item: "1 tablespoon sesame oil" }
    ],
    instructions: [
      { item: "Heat sesame oil in a pan. Cook chicken until browned on all sides." },
      { item: "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens." },
      { item: "Meanwhile, steam broccoli and carrots until tender-crisp." },
      { item: "Divide rice between bowls." },
      { item: "Top with teriyaki chicken and steamed vegetables." },
      { item: "Garnish with sesame seeds and green onions. Serve hot." }
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "1240mg"
    },
    chefTips: [
      { item: "Use chicken thighs for juicier meat" },
      { item: "Make homemade teriyaki sauce for better flavor control" },
      { item: "Add edamame for extra protein" },
      { item: "Meal prep by cooking rice and chicken ahead" }
    ]
  },

  {
    img: "img/imgi_2_photo-1574894709920-11b28e7367e3.jpg",
    alt: "Lasagna Bolognese",
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    difficulty: "Intermediate",
    category: "Italian",
    rating: 4.9,
    reviews: "(478 reviews)",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    noteTitle: "Extended Preparation Time",
    noteDescription: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "12 lasagna sheets" },
      { item: "500g ground beef" },
      { item: "400g canned tomatoes" },
      { item: "1 onion, diced" },
      { item: "2 carrots, diced" },
      { item: "500ml béchamel sauce" },
      { item: "200g mozzarella, grated" },
      { item: "100g parmesan cheese" },
      { item: "Fresh basil" }
    ],
    instructions: [
      { item: "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes." },
      { item: "Cook lasagna sheets according to package directions. Drain and set aside." },
      { item: "Preheat oven to 180°C (350°F)." },
      { item: "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times." },
      { item: "Top final layer with béchamel, mozzarella, and parmesan cheese." },
      { item: "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving." }
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg"
    },
    chefTips: [
      { item: "Make bolognese sauce a day ahead for better flavor" },
      { item: "Don't skip the resting time after baking" },
      { item: "Use fresh pasta sheets for best texture" },
      { item: "Freeze leftovers in individual portions" }
    ]
  },

  {
    img: "img/imgi_2_photo-1565557623262-b51c2513a641.jpg",
    alt: "Chicken Tikka Masala",
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.7,
    reviews: "(389 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    noteTitle: "Extended Preparation Time",
    noteDescription: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "600g chicken breast, cubed" },
      { item: "1 cup plain yogurt" },
      { item: "2 tablespoons tikka masala paste" },
      { item: "400ml coconut cream" },
      { item: "1 onion, diced" },
      { item: "4 cloves garlic, minced" },
      { item: "2 tablespoons ginger, grated" },
      { item: "400g canned tomatoes" },
      { item: "Fresh cilantro for garnish" }
    ],
    instructions: [
      { item: "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes." },
      { item: "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside." },
      { item: "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute." },
      { item: "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes." },
      { item: "Stir in coconut cream and remaining yogurt. Add chicken back to the pan." },
      { item: "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice." }
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbohydrates: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg"
    },
    chefTips: [
      { item: "Marinate chicken overnight for deeper flavor" },
      { item: "Use full-fat coconut cream for richest sauce" },
      { item: "Adjust spice level by varying the tikka paste amount" },
      { item: "Serve with naan bread and basmati rice" }
    ]
  },

  {
    img: "img/imgi_2_photo-1509722747041-616f39b57569.jpg",
    alt: "Caprese Sandwich",
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    difficulty: "Easy",
    category: "Italian",
    rating: 4.5,
    reviews: "(189 reviews)",
    prepTime: "10 min",
    cookTime: "5 min",
    servings: "2 people",
    ingredients: [
      { item: "1 ciabatta bread" },
      { item: "200g fresh mozzarella, sliced" },
      { item: "2 large tomatoes, sliced" },
      { item: "Fresh basil leaves" },
      { item: "3 tablespoons pesto" },
      { item: "2 tablespoons balsamic glaze" },
      { item: "Olive oil" },
      { item: "Salt and pepper" }
    ],
    instructions: [
      { item: "Slice ciabatta bread in half horizontally." },
      { item: "Toast bread lightly until just crispy." },
      { item: "Spread pesto on both sides of bread." },
      { item: "Layer mozzarella slices, tomato slices, and fresh basil leaves." },
      { item: "Drizzle with olive oil and balsamic glaze. Season with salt and pepper." },
      { item: "Close sandwich, cut in half, and serve immediately." }
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbohydrates: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    chefTips: [
      { item: "Use ripe, in-season tomatoes for best flavor" },
      { item: "Buffalo mozzarella is traditional but harder to slice" },
      { item: "Toast bread lightly - not too crispy" },
      { item: "Add prosciutto or salami for a heartier sandwich" }
    ]
  },

  {
    img: "img/imgi_2_photo-1546069901-ba9599a7e63c.jpg",
    alt: "Mediterranean Quinoa Bowl",
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    category: "Mediterranean",
    rating: 4.5,
    reviews: "(156 reviews)",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: "2 people",
    noteTitle: "Extended Preparation Time",
    noteDescription: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "1 cup quinoa" },
      { item: "Cherry tomatoes, halved" },
      { item: "Cucumber, diced" },
      { item: "Red onion, sliced" },
      { item: "Kalamata olives" },
      { item: "Feta cheese, crumbled" },
      { item: "Fresh parsley" },
      { item: "Tahini dressing" }
    ],
    instructions: [
      { item: "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes." },
      { item: "While quinoa cooks, prepare all vegetables and set aside." },
      { item: "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth." },
      { item: "Fluff cooked quinoa with a fork and let cool slightly." },
      { item: "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives." },
      { item: "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing." }
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbohydrates: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg"
    },
    chefTips: [
      { item: "Rinse quinoa well to remove bitter coating" },
      { item: "Let quinoa cool before adding fresh ingredients" },
      { item: "Make extra tahini dressing - it keeps well in the fridge" },
      { item: "Add grilled chicken or chickpeas for extra protein" }
    ]
  },

  {
    img: "img/imgi_2_photo-1547592166-23ac45744acd.jpg",
    alt: "French Onion Soup",
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    difficulty: "Intermediate",
    category: "Mediterranean",
    rating: 4.7,
    reviews: "(267 reviews)",
    prepTime: "15 min",
    cookTime: "60 min",
    servings: "4 people",
    noteTitle: "Extended Preparation Time",
    noteDescription: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "4 large onions, thinly sliced" },
      { item: "4 tablespoons butter" },
      { item: "1 liter beef broth" },
      { item: "1/2 cup white wine" },
      { item: "2 bay leaves" },
      { item: "Fresh thyme" },
      { item: "Baguette slices" },
      { item: "200g Gruyère cheese, grated" }
    ],
    instructions: [
      { item: "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized." },
      { item: "Add white wine and deglaze the pot, scraping up brown bits." },
      { item: "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes." },
      { item: "Meanwhile, toast baguette slices until golden." },
      { item: "Ladle soup into oven-safe bowls. Top with toasted bread and cheese." },
      { item: "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot." }
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbohydrates: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    },
    chefTips: [
      { item: "Patience is key - don't rush the onion caramelization" },
      { item: "Use good quality beef broth for best flavor" },
      { item: "Gruyère can be substituted with Swiss cheese" },
      { item: "Watch carefully when broiling to avoid burning" }
    ]
  },

  {
    img: "img/imgi_2_photo-1574071318508-1cdbab80d002.jpg",
    alt: "Margherita Pizza",
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    category: "Italian",
    rating: 4.9,
    reviews: "(512 reviews)",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    noteTitle: "Extended Preparation Time",
    noteDescription: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "300g pizza dough" },
      { item: "200g crushed tomatoes" },
      { item: "250g fresh mozzarella" },
      { item: "Fresh basil leaves" },
      { item: "2 tablespoons olive oil" },
      { item: "2 cloves garlic, minced" },
      { item: "Salt and pepper to taste" },
      { item: "Parmesan cheese for topping" }
    ],
    instructions: [
      { item: "Let pizza dough come to room temperature and rest for 1 hour." },
      { item: "Preheat oven to maximum temperature (usually 250°C/480°F)." },
      { item: "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce." },
      { item: "Roll out dough on a floured surface to desired thickness." },
      { item: "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil." },
      { item: "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan." }
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbohydrates: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg"
    },
    chefTips: [
      { item: "Use a pizza stone for crispier crust" },
      { item: "Don't overload with toppings - less is more" },
      { item: "Add basil after baking to keep it fresh" },
      { item: "Let dough rest properly for best texture" }
    ]
  },

  {
    img: "img/imgi_2_photo-1455619452474-d2be8b1e70cd.jpg",
    alt: "Thai Green Curry",
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.7,
    reviews: "(312 reviews)",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
      { item: "2 tablespoons green curry paste" },
      { item: "400ml coconut milk" },
      { item: "300g chicken breast, sliced" },
      { item: "1 red bell pepper, sliced" },
      { item: "100g green beans" },
      { item: "1 eggplant, cubed" },
      { item: "2 tablespoons fish sauce" },
      { item: "1 tablespoon palm sugar" },
      { item: "Fresh Thai basil leaves" }
    ],
    instructions: [
      { item: "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant." },
      { item: "Add half the coconut milk and stir to combine with the curry paste." },
      { item: "Add sliced chicken and cook until no longer pink, about 5 minutes." },
      { item: "Add remaining coconut milk, vegetables, fish sauce, and palm sugar." },
      { item: "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened." },
      { item: "Stir in fresh Thai basil leaves. Serve hot with jasmine rice." }
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbohydrates: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg"
    },
    chefTips: [
      { item: "Adjust spice level by using more or less curry paste" },
      { item: "Add vegetables in stages based on cooking time needed" },
      { item: "Fresh Thai basil is essential for authentic flavor" },
      { item: "Use full-fat coconut milk for richest, creamiest sauce" }
    ]
  },

  {
    img: "img/imgi_2_photo-1467003909585-2f8a72700288.jpg",
    alt: "Honey Garlic Salmon",
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Easy",
    category: "Seafood",
    rating: 4.9,
    reviews: "(187 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
      { item: "2 salmon fillets (6oz each)" },
      { item: "3 tablespoons honey" },
      { item: "2 tablespoons soy sauce" },
      { item: "4 cloves garlic, minced" },
      { item: "1 tablespoon olive oil" },
      { item: "1 teaspoon fresh ginger, grated" },
      { item: "Sesame seeds for garnish" },
      { item: "Green onions, sliced" }
    ],
    instructions: [
      { item: "Pat salmon fillets dry with paper towels. Season with salt and pepper." },
      { item: "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger." },
      { item: "Heat olive oil in a large skillet over medium-high heat." },
      { item: "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden." },
      { item: "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes." },
      { item: "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice." }
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbohydrates: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg"
    },
    chefTips: [
      { item: "Don't overcook salmon - it should be slightly pink in the center" },
      { item: "Use wild-caught salmon for best flavor and nutrition" },
      { item: "Let the sauce caramelize slightly for deeper flavor" },
      { item: "Pair with steamed broccoli or asparagus for a complete meal" }
    ]
  },

  {
    img: "img/imgi_2_photo-1565299585323-38d6b0865b47.jpg",
    alt: "Beef Tacos",
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    difficulty: "Easy",
    category: "American",
    rating: 4.6,
    reviews: "(278 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      { item: "500g ground beef" },
      { item: "8 taco shells" },
      { item: "1 onion, diced" },
      { item: "2 tablespoons taco seasoning" },
      { item: "Shredded lettuce" },
      { item: "Diced tomatoes" },
      { item: "Shredded cheddar cheese" },
      { item: "Sour cream" },
      { item: "Salsa" }
    ],
    instructions: [
      { item: "Heat a large skillet over medium-high heat. Cook ground beef until browned." },
      { item: "Add diced onion and cook until softened, about 5 minutes." },
      { item: "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes." },
      { item: "Warm taco shells according to package directions." },
      { item: "Fill each shell with seasoned beef." },
      { item: "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately." }
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbohydrates: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg"
    },
    chefTips: [
      { item: "Drain excess fat from beef for healthier tacos" },
      { item: "Warm shells in oven for better texture" },
      { item: "Prepare all toppings before cooking beef" },
      { item: "Use ground turkey for a lighter option" }
    ]
  },

  {
    img: "img/imgi_2_photo-1612874742237-6526221588e3.jpg",
    alt: "Creamy Spaghetti Carbonara",
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    difficulty: "Easy",
    category: "Italian",
    rating: 4.8,
    reviews: "(234 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      { item: "400g spaghetti pasta" },
      { item: "200g pancetta or guanciale, diced" },
      { item: "4 large eggs" },
      { item: "100g Pecorino Romano cheese, grated" },
      { item: "50g Parmesan cheese, grated" },
      { item: "Freshly ground black pepper" },
      { item: "Salt for pasta water" }
    ],
    instructions: [
      { item: "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente." },
      { item: "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes." },
      { item: "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper." },
      { item: "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta." },
      { item: "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce." },
      { item: "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!" }
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbohydrates: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg"
    },
    chefTips: [
      { item: "Use room temperature eggs for a smoother sauce consistency" },
      { item: "Work quickly when mixing eggs with hot pasta to avoid scrambling" },
      { item: "Reserve extra pasta water - it's the secret to perfect creaminess" },
      { item: "Freshly grated cheese makes all the difference in flavor" },
      { item: "Never add cream - authentic carbonara is made with eggs only" }
    ]
  },

  {
    img: "img/imgi_2_photo-1559314809-0d155014e29e.jpg",
    alt: "Pad Thai",
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.8,
    reviews: "(445 reviews)",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: [
      { item: "200g rice noodles" },
      { item: "200g shrimp, peeled" },
      { item: "2 eggs" },
      { item: "3 tablespoons tamarind paste" },
      { item: "2 tablespoons fish sauce" },
      { item: "1 tablespoon palm sugar" },
      { item: "Bean sprouts" },
      { item: "Crushed peanuts" },
      { item: "Lime wedges and cilantro" }
    ],
    instructions: [
      { item: "Soak rice noodles in warm water for 30 minutes. Drain and set aside." },
      { item: "Mix tamarind paste, fish sauce, and palm sugar to make the sauce." },
      { item: "Heat wok over high heat. Scramble eggs and set aside." },
      { item: "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes." },
      { item: "Add scrambled eggs and bean sprouts. Toss everything together." },
      { item: "Serve topped with crushed peanuts, lime wedges, and cilantro." }
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbohydrates: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg"
    },
    chefTips: [
      { item: "Don't oversoak noodles or they'll be mushy" },
      { item: "Cook on high heat for authentic wok flavor" },
      { item: "Balance sweet, sour, and salty flavors" },
      { item: "Prepare all ingredients before starting to cook" }
    ]
  },

  {
    img: "img/imgi_2_photo-1601050690597-df0568f70950.jpg",
    alt: "Greek Moussaka",
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate",
    category: "Mediterranean",
    rating: 4.8,
    reviews: "(234 reviews)",
    prepTime: "30 min",
    cookTime: "60 min",
    servings: "4 people",
    alert: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      { item: "3 large eggplants, sliced" },
      { item: "500g ground lamb" },
      { item: "400g canned tomatoes" },
      { item: "1 onion, diced" },
      { item: "3 cloves garlic, minced" },
      { item: "500ml béchamel sauce" },
      { item: "100g parmesan cheese" },
      { item: "Cinnamon and oregano" },
      { item: "Olive oil" }
    ],
    instructions: [
      { item: "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry." },
      { item: "Brush eggplant slices with olive oil, grill or bake until softened." },
      { item: "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes." },
      { item: "Preheat oven to 180°C (350°F)." },
      { item: "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan." },
      { item: "Bake for 45 minutes until golden. Let rest 15 minutes before serving." }
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbohydrates: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg"
    },
    chefTips: [
      { item: "Salt eggplant to remove bitterness" },
      { item: "Don't skip the resting time - it helps set the layers" },
      { item: "Use ground beef if lamb is unavailable" },
      { item: "Make ahead and reheat for easier serving" }
    ]
  },

];


function getMeal() {
  var randomIndex = Math.floor(Math.random() * meals.length)
  var myMeal = meals[randomIndex];
  var ingredientsHTML = "";
  var instructionsHTML = "";
  var chefTipsHTML = "";
  for (var j = 0; j < myMeal.ingredients.length; j++) {
    ingredientsHTML += ` <li class="d-flex">
                         <div class="my-circ d-flex align-items-center justify-content-center fw-bold text-white">${j + 1}</div>
                         <span>${myMeal.ingredients[j].item}</span>
                      </li> `
  }
  for (var x = 0; x < myMeal.instructions.length; x++) {
    instructionsHTML += ` <div class="take-space d-flex align-items-center column-gap-3 row-gap-2">
                                <div class="my-squ fw-bold text-white d-flex justify-content-center align-items-center">${x + 1}</div>
                                <p>${myMeal.instructions[x].item}</p>
                            </div>`
  }
  for (var y = 0; y < myMeal.chefTips.length; y++) {
    chefTipsHTML += `  <div class="fath d-flex align-items-center">
                    <span class="cir-true d-flex justify-content-center align-items-center"><i class="fa-solid fa-check" style="color: #ffffff;"></i></span>
                    <p>${myMeal.chefTips[y].item}</p>
                 </div>`
  }
  var noteHTML = "";
  if (myMeal.noteTitle) {
    noteHTML += ` <div class="mid d-flex align-items-center column-gap-2 rounded-3 mb-4">
                         <span><i class="fa-solid fa-triangle-exclamation fs-5" style="color: #f54900;"></i></span>
                         <div class="parent">
                            <p class="m-0 para-t fw-semibold">${myMeal.noteTitle}</p>
                            <p class="para-b m-0">${myMeal.noteDescription}</p>
                         </div>
                    </div>`;
  }
  else {
    noteHTML = "";
  }
  var cartona = `
            <div class="col-lg-5 bg-white p-0">
                <figure class="inner position-relative">
                    <img src=${myMeal.img} alt="${myMeal.alt}">
                    <div class="d-flex position-absolute top px-3 py-2 rounded-pill bg-white">
                        <span class="me-1">
                            <i class="fa-solid fa-star" style="color: #fdc700;"></i>
                        </span>
                        <span class="rate me-1 fw-semibold">${myMeal.rating}</span>
                        <span class="review">${myMeal.reviews}</span>
                    </div>
                    <div class="d-flex column-gap-5 justify-content-evenly  text-center position-absolute bottom bg-white rounded-4">
                        <div>
                            <span>
                                <i class="fa-solid fa-clock" style="color: #ff6900;"></i>
                            </span>
                            <p class="time m-0">Prep Time</p>
                            <p class="prep fw-bold">${myMeal.prepTime}</p>
                        </div>
                        <div>
                            <span>
                              <i class="fa-solid fa-fire-burner" style="color: #fb2c36;"></i>
                            </span>
                            <p class="m-0 cook">Cook Time</p>
                            <p class="fw-bold coTime">${myMeal.cookTime}</p>
                        </div>
                        <div>
                            <span>
                                <i class="fa-solid fa-users" style="color: #2b7fff;"></i>
                            </span>
                            <p class="m-0 serv">Servings</p>
                            <p class="fw-bold my-serv">${myMeal.servings}</p>
                        </div>
                    </div>
                </figure>
            </div>
            <div class="col-lg-7 bg-white p-0 ">
                <div class="inner">
                    <header class="d-flex flex-row align-items-center justify-content-between">
                    <div class="left">
                            <div class="mb-3">
                                <span class="green rounded-pill me-2 fw-semibold">${myMeal.difficulty}</span>
                                <span class="bluee rounded-pill fw-semibold">${myMeal.category}</span>
                            </div>
                            <h3 class="fw-bold">${myMeal.name}</h3>
                            <p class="finalll">${myMeal.description}</p>
                        </div>
                         <div class="right d-flex column-gap-2 mb-2">
                            <button class="btn bt-1 rounded-3"><i class="fa-solid fa-bookmark" style="color: #f54900;"></i></button>
                            <button class="btn bt-2 rounded-3"><i class="fa-solid fa-share-nodes" style="color: #f54900;"></i></button>
                        </div> 
                    </header>
         ${noteHTML}
<ul class="nav nav-pills mb-3 d-flex justify-content-center" id="pills-tab" role="tablist">
  <li class="nav-item" role="presentation">
    <button class="nav-link active" id="ingredients-first" data-bs-toggle="pill" data-bs-target="#ingredients" type="button" role="tab" aria-controls="ingredients" aria-selected="true"><i class="fa-solid fa-list-check me-1"></i> Ingredients</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link expect" id="instructions-second" data-bs-toggle="pill" data-bs-target="#instructions" type="button" role="tab" aria-controls="instructions" aria-selected="false"><i class="fa-solid fa-book-open me-1"></i>Instructions</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link expect" id="nutrition-third" data-bs-toggle="pill" data-bs-target="#nutrition" type="button" role="tab" aria-controls="nutrition" aria-selected="false"><i class="fa-solid fa-chart-pie me-1"></i>Nutrition</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link expect" id="chefsTips-four" data-bs-toggle="pill" data-bs-target="#chefsTips" type="button" role="tab" aria-controls="chefsTips" aria-selected="false"><i class="fa-solid fa-lightbulb me-1"></i>Chef's Tips</button>
  </li>

</ul>
<div class="tab-content" id="pills-tabContent">
  <div class="tab-pane fade show active" id="ingredients" role="tabpanel" aria-labelledby="ingredients-first" tabindex="0">
                            <div class="ingredients rounded-4" id="ingredients">
                        <ul class="d-flex flex-column row-gap-3 py-4">
                        ${ingredientsHTML}                
                        </ul>
                        </div>
  </div>
  <div class="tab-pane fade" id="instructions" role="tabpanel" aria-labelledby="instructions-second" tabindex="0">
                            <div class="instructions" id="instructions">
                     ${instructionsHTML}
                        </div>
  </div>
  <div class="tab-pane fade" id="nutrition" role="tabpanel" aria-labelledby="nutrition-third" tabindex="0">
             <div class="nutrition" id="nutrition">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <div class="d-flex justify-content-between fir-pa">
                                       <div class="d-flex column-gap-2 align-items-center">
                                        <div class="one rounded-3 d-flex align-items-center justify-content-center"><i class="fa-solid fa-fire" style="color: #f54900;"></i></div>
                                        <span class="fw-semibold">Calories</span>
                                       </div>
                                       <span class="fw-bold">${myMeal.nutrition.calories}</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="d-flex justify-content-between fir-pa">
                                       <div class="d-flex column-gap-2 align-items-center">
                                        <div class="two rounded-3 d-flex align-items-center justify-content-center"><i class="fa-solid fa-dumbbell" style="color: #155dfc;"></i></div>
                                        <span class="fw-semibold">Protein</span>
                                       </div>
                                       <span class="fw-bold">${myMeal.nutrition.protein}</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="d-flex justify-content-between fir-pa">
                                       <div class="d-flex column-gap-2 align-items-center">
                                        <div class="three rounded-3 d-flex align-items-center justify-content-center"><i class="fa-solid fa-wheat-awn" style="color: #d08700;"></i></div>
                                        <span class="fw-semibold">Carbohydrates</span>
                                       </div>
                                       <span class="fw-bold">${myMeal.nutrition.carbohydrates}</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="d-flex justify-content-between fir-pa">
                                       <div class="d-flex column-gap-2 align-items-center">
                                        <div class="four rounded-3 d-flex align-items-center justify-content-center"><i class="fa-solid fa-droplet" style="color: #e7000b;"></i></div>
                                        <span class="fw-semibold">Fat</span>
                                       </div>
                                       <span class="fw-bold">${myMeal.nutrition.fat}</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="d-flex justify-content-between fir-pa">
                                       <div class="d-flex column-gap-2 align-items-center">
                                        <div class="five rounded-3 d-flex align-items-center justify-content-center"><i class="fa-solid fa-seedling" style="color: #00a63e;"></i></div>
                                        <span class="fw-semibold">Fiber</span>
                                       </div>
                                       <span class="fw-bold">${myMeal.nutrition.fiber}</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="d-flex justify-content-between fir-pa">
                                       <div class="d-flex column-gap-2 align-items-center">
                                        <div class="six rounded-3 d-flex align-items-center justify-content-center"><i class="fa-solid fa-cube" style="color: #e60076;"></i></div>
                                        <span class="fw-semibold">Sodium</span>
                                       </div>
                                       <span class="fw-bold">${myMeal.nutrition.sodium}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
  </div>
  <div class="tab-pane fade" id="chefsTips" role="tabpanel" aria-labelledby="chefsTips-four" tabindex="0">
                            <div class="chefsTips d-flex flex-column row-gap-3" id="chefsTips">
                          ${chefTipsHTML}
                        </div>
  </div>
</div>
                    <div class="last-sec">
                        <button onclick="getMeal()" class="text-white btn fw-semibold"><i class="fa-solid fa-rotate" style="color: #ffffff;"></i>Try Another Recipe</button>
                    </div>
                </div>
            </div>
`;
  document.getElementById("rowData").innerHTML = cartona;
}
getMeal();
