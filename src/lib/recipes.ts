export type Recipe = {
  id: number;
  title: string;
  description: string;
  image: string;
  ingredients: string[];
  steps: string[];
};

export const RECIPES: Recipe[] = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta.",
    image: "/recipe1.jpg",
    ingredients: [
      "200g spaghetti",
      "100g pancetta",
      "2 eggs",
      "50g parmesan cheese",
      "Salt & pepper",
    ],
    steps: [
      "Boil pasta in salted water.",
      "Cook pancetta until crispy.",
      "Whisk eggs with cheese.",
      "Mix pasta with pancetta, then add egg mixture off heat.",
      "Serve with extra parmesan.",
    ],
  },
  {
    id: 2,
    title: "Chicken Curry",
    description: "Spicy and flavorful chicken curry with aromatic spices.",
    image: "/recipe2.jpg",
    ingredients: [
      "500g chicken",
      "2 onions",
      "2 tomatoes",
      "Ginger-garlic paste",
      "Curry powder",
      "Salt & oil",
    ],
    steps: [
      "Sauté onions until golden.",
      "Add ginger-garlic paste & tomatoes.",
      "Stir in curry powder.",
      "Add chicken & cook until done.",
      "Garnish with coriander & serve.",
    ],
  },
  {
    id: 3,
    title: "Pancakes",
    description: "Fluffy pancakes perfect for breakfast.",
    image: "/recipe3.jpg",
    ingredients: [
      "1 cup flour",
      "2 tbsp sugar",
      "1 egg",
      "1 cup milk",
      "2 tbsp butter",
    ],
    steps: [
      "Mix dry ingredients.",
      "Add milk, egg, and butter.",
      "Whisk into smooth batter.",
      "Cook on pan until golden.",
      "Serve with syrup.",
    ],
  },
];
