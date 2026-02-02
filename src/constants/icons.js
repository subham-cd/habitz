// src/constants/icons.js
// Using Ionicons from @expo/vector-icons

export const HABIT_ICONS = [
  // Fitness & Health
  { name: "fitness", icon: "fitness-outline", category: "fitness" },
  { name: "barbell", icon: "barbell-outline", category: "fitness" },
  { name: "bicycle", icon: "bicycle-outline", category: "fitness" },
  { name: "walk", icon: "walk-outline", category: "fitness" },
  { name: "water", icon: "water-outline", category: "health" },
  { name: "heart", icon: "heart-outline", category: "health" },
  { name: "medkit", icon: "medkit-outline", category: "health" },
  { name: "pulse", icon: "pulse-outline", category: "health" },

  // Wellness & Mindfulness
  { name: "leaf", icon: "leaf-outline", category: "wellness" },
  { name: "moon", icon: "moon-outline", category: "wellness" },
  { name: "sunny", icon: "sunny-outline", category: "wellness" },
  { name: "bed", icon: "bed-outline", category: "wellness" },

  // Learning & Education
  { name: "book", icon: "book-outline", category: "learning" },
  { name: "school", icon: "school-outline", category: "learning" },
  { name: "bulb", icon: "bulb-outline", category: "learning" },
  { name: "language", icon: "language-outline", category: "learning" },
  { name: "calculator", icon: "calculator-outline", category: "learning" },

  // Creative
  { name: "brush", icon: "brush-outline", category: "creative" },
  {
    name: "musical-notes",
    icon: "musical-notes-outline",
    category: "creative",
  },
  { name: "camera", icon: "camera-outline", category: "creative" },
  { name: "create", icon: "create-outline", category: "creative" },
  {
    name: "color-palette",
    icon: "color-palette-outline",
    category: "creative",
  },

  // Work & Productivity
  { name: "briefcase", icon: "briefcase-outline", category: "work" },
  { name: "laptop", icon: "laptop-outline", category: "work" },
  { name: "code", icon: "code-slash-outline", category: "work" },
  { name: "mail", icon: "mail-outline", category: "work" },
  { name: "checkmark-done", icon: "checkmark-done-outline", category: "work" },
  { name: "document", icon: "document-text-outline", category: "work" },

  // Home & Life
  { name: "home", icon: "home-outline", category: "life" },
  { name: "restaurant", icon: "restaurant-outline", category: "life" },
  { name: "cart", icon: "cart-outline", category: "life" },
  { name: "nutrition", icon: "nutrition-outline", category: "life" },
  { name: "wine", icon: "wine-outline", category: "life" },

  // Social
  { name: "people", icon: "people-outline", category: "social" },
  { name: "call", icon: "call-outline", category: "social" },
  { name: "chatbox", icon: "chatbox-outline", category: "social" },
  { name: "heart-circle", icon: "heart-circle-outline", category: "social" },

  // Hobbies
  {
    name: "game-controller",
    icon: "game-controller-outline",
    category: "hobbies",
  },
  { name: "football", icon: "football-outline", category: "hobbies" },
  { name: "headset", icon: "headset-outline", category: "hobbies" },
  { name: "flower", icon: "flower-outline", category: "hobbies" },
  { name: "paw", icon: "paw-outline", category: "hobbies" },

  // Money & Finance
  { name: "cash", icon: "cash-outline", category: "finance" },
  { name: "card", icon: "card-outline", category: "finance" },
  { name: "trending-up", icon: "trending-up-outline", category: "finance" },

  // Time & Focus
  { name: "time", icon: "time-outline", category: "productivity" },
  { name: "timer", icon: "timer-outline", category: "productivity" },
  { name: "hourglass", icon: "hourglass-outline", category: "productivity" },
  { name: "alarm", icon: "alarm-outline", category: "productivity" },

  // Miscellaneous
  { name: "star", icon: "star-outline", category: "misc" },
  { name: "trophy", icon: "trophy-outline", category: "misc" },
  { name: "ribbon", icon: "ribbon-outline", category: "misc" },
  { name: "flag", icon: "flag-outline", category: "misc" },
  { name: "rocket", icon: "rocket-outline", category: "misc" },
  { name: "sparkles", icon: "sparkles-outline", category: "misc" },
  { name: "gift", icon: "gift-outline", category: "misc" },
  { name: "umbrella", icon: "umbrella-outline", category: "misc" },

  // Travel & Adventure
  { name: "airplane", icon: "airplane-outline", category: "travel" },
  { name: "map", icon: "map-outline", category: "travel" },
  { name: "boat", icon: "boat-outline", category: "travel" },
  { name: "bus", icon: "bus-outline", category: "travel" },

  // Food & Drink (Extra)
  { name: "coffee", icon: "cafe-outline", category: "life" },
  { name: "pizza", icon: "fast-food-outline", category: "life" },
  { name: "beer", icon: "beer-outline", category: "life" },
  { name: "ice-cream", icon: "ice-cream-outline", category: "life" },

  // Self Care & Beauty
  { name: "shave", icon: "cut-outline", category: "wellness" },
  { name: "skin-care", icon: "bandage-outline", category: "wellness" },
  { name: "mirror", icon: "eye-outline", category: "wellness" },

  // Finance & Shopping (Extra)
  { name: "wallet", icon: "wallet-outline", category: "finance" },
  { name: "price-tag", icon: "pricetag-outline", category: "finance" },
  { name: "store", icon: "storefront-outline", category: "finance" },

  // Tools & Skills
  { name: "hammer", icon: "hammer-outline", category: "creative" },
  { name: "wrench", icon: "build-outline", category: "creative" },
  { name: "terminal", icon: "terminal-outline", category: "work" },

  // Nature & Weather
  { name: "tree", icon: "tree-outline", category: "wellness" },
  { name: "cloud", icon: "cloud-outline", category: "misc" },
  { name: "thunder", icon: "thunderstorm-outline", category: "misc" },

  // Communication & Media
  { name: "radio", icon: "radio-outline", category: "hobbies" },
  { name: "tv", icon: "tv-outline", category: "hobbies" },
  { name: "newspaper", icon: "newspaper-outline", category: "learning" },
  { name: "mic", icon: "mic-outline", category: "creative" },

  // Security & Privacy
  { name: "lock", icon: "lock-closed-outline", category: "work" },
  { name: "key", icon: "key-outline", category: "life" },


  
];


export const ICON_CATEGORIES = [
  { id: "all", name: "All", icon: "grid-outline" },
  { id: "fitness", name: "Fitness", icon: "fitness-outline" },
  { id: "health", name: "Health", icon: "heart-outline" },
  { id: "wellness", name: "Wellness", icon: "leaf-outline" },
  { id: "learning", name: "Learning", icon: "book-outline" },
  { id: "creative", name: "Creative", icon: "brush-outline" },
  { id: "work", name: "Work", icon: "briefcase-outline" },
  { id: "life", name: "Life", icon: "home-outline" },
  { id: "social", name: "Social", icon: "people-outline" },
  { id: "hobbies", name: "Hobbies", icon: "game-controller-outline" },
  { id: "finance", name: "Finance", icon: "cash-outline" }, // New
  { id: "travel", name: "Travel", icon: "airplane-outline" }, // New
];
