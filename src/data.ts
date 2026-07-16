export interface MenuItem {
  name: string;
  description: string;
  badge?: string;
  tag?: string;
}

export interface MenuSection {
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export interface Review {
  quote: string;
  author: string;
  source: string;
  rating: number;
  relativeTime: string;
  highlightedWord: string;
}

export const MENU_DATA: MenuSection[] = [
  {
    title: "Savoury Favourites",
    subtitle: "Piped-hot, handmade, and flaky traditional pies and rolls baked daily.",
    items: [
      {
        name: "Steak and Cheese Pie",
        description: "Slow-cooked, melt-in-your-mouth tender steak chunks folded into perfect rich gravy with a thick, golden molten cheese layer and light, buttery flaky puff pastry top.",
        badge: "Award Contender",
        tag: "Best Seller"
      },
      {
        name: "Traditional Hot Pies",
        description: "Freshly baked classic meat pies made from scratch with premium NZ beef, rich seasoned gravy, and crisp baked pastry bases.",
        tag: "Classic"
      },
      {
        name: "Chicken Filled Roll",
        description: "Crispy freshly-baked baguette loaded with juicy chicken seasoned to perfection, fresh salad fillings, and smooth light dressing.",
        badge: "Lunch Favourite",
        tag: "Customer Go-To"
      }
    ]
  },
  {
    title: "Sweet Bakery Favourites",
    subtitle: "Fluffy, pillowy treats generously filled and lightly dusted by hand.",
    items: [
      {
        name: "Cream Doughnut",
        description: "Classic golden-fried, split-open sugar-dusted yeast doughnut packed with real, thick fresh whipped cream and a sweet touch of strawberry jam.",
        badge: "Legendary",
        tag: "Famous"
      },
      {
        name: "Custard Cream Donut",
        description: "Indulgent, pillowy-soft yeast doughnut piping hot with smooth, silky pastry custard cream, glazed and baked to absolute perfection.",
        tag: "Sweet Classic"
      }
    ]
  },
  {
    title: "Fresh Breads",
    subtitle: "Traditional crusty bread loaves, kneaded daily using premium local flour.",
    items: [
      {
        name: "Tank Loaf",
        description: "Traditional local-style high-top square bakery bread, sliced thick with a soft white crumb and clean golden outer crust. Perfect for morning toast.",
        tag: "Daily Essential"
      },
      {
        name: "French Sticks",
        description: "Long, traditional golden baguettes, beautifully scored, boasting an open airy texture inside and a satisfying, crisp crackly crust outside.",
        tag: "Baked Fresh"
      }
    ]
  },
  {
    title: "Coffee & Drinks",
    subtitle: "Freshly pulled espresso using premium beans, made by passionate hands.",
    items: [
      {
        name: "Waipuna Signature Mocha",
        description: "Rich, velvety espresso blended with dark, premium chocolate and creamy steamed milk, finished with a delicate dusting of cocoa powder.",
        badge: "Highly Recommended",
        tag: "Local Obsession"
      },
      {
        name: "Barista Coffee",
        description: "Perfectly balanced espresso extractions with silky textured milk. Choose from Flat White, Latte, Cappuccino, Long Black, or Macchiato.",
        tag: "Morning Ritual"
      },
      {
        name: "Hot Drinks",
        description: "Rich traditional Hot Chocolate, aromatic Spiced Chai Latte, or selection of premium tea leaves brewed hot for chilly mornings.",
        tag: "Warmers"
      },
      {
        name: "Cold Beverages",
        description: "A refreshing fridge selection of juices, sodas, and classic flavoured milk bottles to pair perfectly with your hot savoury pie.",
        tag: "Chilled"
      }
    ]
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    quote: "OMG. Had the steak and cheese pie and it is incredible. The pastry melts in your mouth with that perfect crisp on top. The steak just falls apart and the gravy and cheese are perfect and blend together beautifully.",
    author: "Local Regular",
    source: "Google Business Review",
    rating: 5,
    relativeTime: "1 week ago",
    highlightedWord: "incredible"
  },
  {
    quote: "I love the food here and coffee. My go to is the chicken filled roll with mocha. The mocha is so good as well as the food.",
    author: "Neighbourhood Fan",
    source: "Yelp Auckland Community",
    rating: 5,
    relativeTime: "3 days ago",
    highlightedWord: "mocha"
  },
  {
    quote: "Best bakery in Mt Wellington! Warm, friendly staff who remember your morning order. Their tank loaves are the freshest in town, and you can't leave without a cream donut.",
    author: "Auckland Foodie",
    source: "Google Local Guide",
    rating: 5,
    relativeTime: "2 weeks ago",
    highlightedWord: "freshest"
  }
];

export const BAKERY_INFO = {
  name: "Waipuna Bakery",
  phone: "09 570 4107",
  email: "hello@waipunabakery.co.nz",
  address: "262 Penrose Road, Mount Wellington, Auckland 1060, New Zealand",
  locationShort: "Mount Wellington, Auckland",
  hours: [
    { day: "Monday", time: "7:00 AM – 4:30 PM" },
    { day: "Tuesday", time: "7:00 AM – 4:30 PM" },
    { day: "Wednesday", time: "7:00 AM – 4:30 PM" },
    { day: "Thursday", time: "7:00 AM – 4:30 PM" },
    { day: "Friday", time: "7:00 AM – 4:30 PM" },
    { day: "Saturday", time: "7:00 AM – 3:00 PM" },
    { day: "Sunday", time: "Closed" }
  ],
  isTodayOpen: (dayIndex: number): string => {
    // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    if (dayIndex === 0) return "Closed today";
    if (dayIndex === 6) return "Open today: 7:00 AM – 3:00 PM";
    return "Open today: 7:00 AM – 4:30 PM";
  },
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.9231652156824!2d174.8239019!3d-36.911032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d494951b142ab%3A0xe9f7c02b11548e65!2s262%20Penrose%20Rd%2C%20Mount%20Wellington%2C%20Auckland%201060%2C%20New%20Zealand!5e0!3m2!1sen!2snz!4v1700000000000!5m2!1sen!2snz",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=262+Penrose+Road,+Mount+Wellington,+Auckland+1060"
};

// Generated custom image mappings
export const IMAGES = {
  hero: "/src/assets/images/waipuna_bakery_hero_1784177031770.jpg",
  steakCheese: "/src/assets/images/waipuna_steak_cheese_1784177045406.jpg",
  creamDonuts: "/src/assets/images/waipuna_cream_donuts_1784177059461.jpg",
  filledRollCoffee: "/src/assets/images/waipuna_filled_roll_coffee_1784177072168.jpg",
  freshBread: "/src/assets/images/waipuna_fresh_bread_1784177089270.jpg"
};
