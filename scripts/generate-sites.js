const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const csvPath = path.join(rootDir, 'Leads2026', 'Lead Tracker-Table 1.csv');
const distDir = path.join(rootDir, 'dist');
const assetsDir = path.join(rootDir, 'assets');
const baseUrl = (process.env.SITE_BASE_URL || 'https://sahilkamble22387-ux.github.io/DemoWebsites').replace(/\/$/, '');

const imageLibrary = {
  cafe: {
    hero: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=1200&q=82',
    gallery: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=82',
    detail: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=82'
  },
  dining: {
    hero: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=82',
    gallery: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=82',
    detail: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=82'
  },
  study: {
    hero: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=82',
    gallery: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1200&q=82',
    detail: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=82'
  },
  pet: {
    hero: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1200&q=82',
    gallery: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=82',
    detail: 'https://images.unsplash.com/photo-1558944351-c6f66d8f2c48?auto=format&fit=crop&w=1200&q=82'
  },
  dessert: {
    hero: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=82',
    gallery: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=82',
    detail: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=82'
  }
};

const customBranding = {
  "1": {
    theme: "theme-cafe",
    layout: "vintage",
    colors: { primary: "#e58e26", primaryRgb: "229, 142, 38", secondary: "#fbf6eb", accent: "#eb4d4b", accentRgb: "235, 77, 75", bg: "#14100c" },
    fontPairing: { heading: "'Playfair Display', Georgia, serif", body: "'Georgia', serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Signatures", "Beverages", "Sides"],
      items: [
        { category: "Signatures", name: "Famous Bun Maska Double Cheese", price: "₹110", desc: "Thick-sliced freshly baked Irani bun slathered with rich salted Amul butter and double cheese slices.", tags: ["Best Seller"] },
        { category: "Signatures", name: "Special Cheese Omelette", price: "₹140", desc: "Fluffy classic three-egg omelette stuffed with gooey cheese, served hot with toasted buttery pav.", tags: ["Chef Special"] },
        { category: "Beverages", name: "Famous Irani Chai", price: "₹40", desc: "Brewed long and slow with rich thickened condensed milk for that classic vintage Irani taste.", tags: ["Best Seller"] },
        { category: "Beverages", name: "Nostalgic Hot Bournvita", price: "₹80", desc: "Classic hot chocolate malt prepared Parsi style in vintage brass kettles.", tags: [] },
        { category: "Sides", name: "Crunchy Butter Khari", price: "₹60", desc: "Baked layered flaky puff pastry biscuits - the ultimate companion for dipping in hot Irani chai.", tags: [] },
        { category: "Sides", name: "Bun Jam Maska", price: "₹95", desc: "Sweet organic mixed fruit jam and premium salted butter spread inside a fresh soft Irani bun.", tags: [] }
      ]
    },
    reviews: [
      { text: "The absolute soul of Pune! Bun maska and Irani chai here is a religious experience.", author: "Aditya S.", role: "Local Guide" },
      { text: "Still holds the same vintage charm as it did decades ago. Quick service and excellent egg omelette!", author: "Komal P.", role: "Google Reviewer" }
    ]
  },
  "2": {
    theme: "theme-study",
    layout: "organic",
    colors: { primary: "#2bc48a", primaryRgb: "43, 196, 138", secondary: "#f5fdfa", accent: "#ff7675", accentRgb: "255, 118, 117", bg: "#060a08" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "healthy-green",
    menu: {
      categories: ["Salads & Bowls", "Keto", "Detox Drinks"],
      items: [
        { category: "Salads & Bowls", name: "Avocado Sourdough Toast", price: "₹390", desc: "Fresh smashed organic Haas avocado, feta crumble, cherry tomatoes, and microgreens on toasted artisan sourdough.", tags: ["Best Seller"] },
        { category: "Salads & Bowls", name: "Acai Berry Glow Bowl", price: "₹425", desc: "Organic acai berries, blueberry, and banana blend topped with homemade gluten-free almond granola.", tags: ["Chef Special"] },
        { category: "Keto", name: "Keto Grilled Chicken Salad", price: "₹460", desc: "Sous-vide chicken breast, fresh baby spinach, toasted walnuts, avocado, and extra virgin olive oil dressing.", tags: ["Vegan Available"] },
        { category: "Keto", name: "Zucchini Zoodles Creamy Pesto", price: "₹380", desc: "Spiralized zucchini noodles in rich creamy basil pesto with pine nuts and sun-dried tomatoes.", tags: [] },
        { category: "Detox Drinks", name: "Japanese Matcha Latte", price: "₹240", desc: "Ceremonial grade Japanese Uji matcha whisked with warm sugar-free almond milk.", tags: ["Vegan"] },
        { category: "Detox Drinks", name: "Activated Charcoal Lemonade", price: "₹190", desc: "Cold-pressed lemon juice, activated organic charcoal, mint, and a touch of stevia.", tags: [] }
      ]
    },
    reviews: [
      { text: "Hands down the best healthy cafe in Pune. Sourdough toast is top tier, and the aesthetic is absolutely calming!", author: "Neha M.", role: "Instagram Foodie" },
      { text: "Amazing vegan and keto options. Perfect place to work or hang out after a yoga session.", author: "Rohan K.", role: "Regular Customer" }
    ]
  },
  "3": {
    theme: "theme-cafe",
    layout: "minimalist",
    colors: { primary: "#a0522d", primaryRgb: "160, 82, 45", secondary: "#faf0e6", accent: "#cd853f", accentRgb: "205, 133, 63", bg: "#0a0705" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Hot Coffee", "Cold Brews", "Bites"],
      items: [
        { category: "Hot Coffee", name: "Premium Cappuccino", price: "₹160", desc: "Double shot of espresso with perfectly textured microfoam and organic cocoa dusting.", tags: ["Best Seller"] },
        { category: "Hot Coffee", name: "Hazelnut Latte", price: "₹180", desc: "Aromatic espresso blended with hot milk and organic Madagascar hazelnut syrup.", tags: [] },
        { category: "Cold Brews", name: "Vietnamese Sweet Iced Coffee", price: "₹175", desc: "Slow dripped cold brew blended with condensed milk and poured over ice.", tags: ["Chef Special"] },
        { category: "Cold Brews", name: "Salted Caramel Frappé", price: "₹195", desc: "Ice-blended espresso, caramel drizzle, sea salt, whipped cream, and cookie crumbs.", tags: ["Best Seller"] },
        { category: "Bites", name: "Tandoori Paneer Sandwich", price: "₹180", desc: "Spiced tandoori cottage cheese cubes and mint chutney in toasted multigrain bread.", tags: [] },
        { category: "Bites", name: "Gooey Chocolate Lava Cake", price: "₹120", desc: "Warm baked chocolate cake with a rich molten lava core, served with cream.", tags: [] }
      ]
    },
    reviews: [
      { text: "A hidden gem! Their specialty caramel frappe and cheese garlic bread are absolute treats.", author: "Priyanka D.", role: "Local Guide" },
      { text: "Super cozy, pocket-friendly, and very peaceful. Great for regular coffee catch-ups.", author: "Vikram S.", role: "Google Reviewer" }
    ]
  },
  "4": {
    theme: "theme-pet",
    layout: "playful",
    colors: { primary: "#ffc048", primaryRgb: "255, 192, 72", secondary: "#fffbf0", accent: "#ff5e57", accentRgb: "255, 94, 87", bg: "#0d0905" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "pet-friendly",
    menu: {
      categories: ["For Humans", "For Pets", "Drinks"],
      items: [
        { category: "For Humans", name: "Creamy Alfredo Pasta", price: "₹320", desc: "Penne pasta in rich garlic parmesan cream sauce with mushrooms and fresh herbs.", tags: ["Best Seller"] },
        { category: "For Humans", name: "Crispy Cheese Loaded Nachos", price: "₹190", desc: "Tortilla chips loaded with warm melted cheese, jalapeños, salsa, and sour cream.", tags: [] },
        { category: "For Pets", name: "Healthy Doggie Chicken Stew", price: "₹180", desc: "Boiled boneless chicken breast shredded with pumpkin, carrots, peas and zero salt.", tags: ["Chef Special"] },
        { category: "For Pets", name: "Oat & Peanut Butter Pupcake", price: "₹120", desc: "Wholesome pet-safe baked muffin iced with sugar-free peanut butter cream.", tags: ["Best Seller"] },
        { category: "Drinks", name: "Fresh Mint Virgin Mojito", price: "₹160", desc: "Muddled fresh mint leaves, lime juice, brown sugar, sparkling soda, and crushed ice.", tags: [] },
        { category: "Drinks", name: "Oreo Mudslide Shake", price: "₹190", desc: "Thick milkshake blended with double chocolate, crushed Oreo cookies, and vanilla bean scoop.", tags: [] }
      ]
    },
    reviews: [
      { text: "A heaven for animal lovers! My dog made so many friends while I enjoyed a wonderful cold coffee.", author: "Anjali G.", role: "Pet Parent" },
      { text: "Best place to de-stress. The dogs are so friendly and the food is surprisingly great too!", author: "Siddharth M.", role: "Dog Lover" }
    ]
  },
  "5": {
    theme: "theme-cafe",
    layout: "vintage",
    colors: { primary: "#4a3728", primaryRgb: "74, 55, 40", secondary: "#faf8f5", accent: "#b87333", accentRgb: "184, 115, 51", bg: "#14100c" },
    fontPairing: { heading: "'Playfair Display', Georgia, serif", body: "'Georgia', serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Mains", "Beverages", "Sweets"],
      items: [
        { category: "Mains", name: "Double Paneer Tikka Roll", price: "₹190", desc: "Spiced paneer tikka chunks wrapped in soft paratha with onion salad and mint chutney.", tags: ["Best Seller"] },
        { category: "Mains", name: "Spicy Grilled Chicken Burger", price: "₹240", desc: "Juicy chicken patty, melt cheese slice, crisp lettuce, tomato, and tandoori mayo.", tags: ["Chef Special"] },
        { category: "Beverages", name: "Traditional South Indian Filter Coffee", price: "₹50", desc: "Strong chicory blend brewed in brass filters and frothed with fresh milk.", tags: ["Best Seller"] },
        { category: "Beverages", name: "Iced Lime & Mint Tea", price: "₹130", desc: "Slow brewed black tea leaves shaken with lime juice, mint leaves, and ice.", tags: [] },
        { category: "Sweets", name: "Warm Brownie with Vanilla Scoop", price: "₹160", desc: "Fudgy hot chocolate walnut brownie topped with a scoop of premium vanilla bean ice cream.", tags: [] },
        { category: "Sweets", name: "Classic Baked Apple Pie", price: "₹140", desc: "Warm cinnamon apple filling in flaky crust pastry, served with warm custard.", tags: [] }
      ]
    },
    reviews: [
      { text: "Very rich taste and friendly service. Their chicken shawarma wrap is amazing!", author: "Sufiyan Khan", role: "Local Reviewer" },
      { text: "A simple and warm local hangout spot. Highly recommend their filter coffee and rolls.", author: "Preeti Y.", role: "Google User" }
    ]
  },
  "6": {
    theme: "theme-dining",
    layout: "lounge",
    colors: { primary: "#ff7675", primaryRgb: "255, 118, 117", secondary: "#fff5f5", accent: "#fdcb6e", accentRgb: "253, 203, 110", bg: "#0d0606" },
    fontPairing: { heading: "'Syne', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "nightlife-lounge",
    menu: {
      categories: ["Coastal Bites", "Beverages", "Goan Desserts"],
      items: [
        { category: "Coastal Bites", name: "Traditional Goan Fish Cutlet", price: "₹260", desc: "Spiced minced fish croquettes breaded and fried to golden perfection, served with spicy hot recheado dip.", tags: ["Chef Special"] },
        { category: "Coastal Bites", name: "Spicy Chicken Cafreal Pav", price: "₹240", desc: "Juicy chicken thighs cooked in green Goan coriander-spice paste inside fresh buttered pav.", tags: ["Best Seller"] },
        { category: "Beverages", name: "Cold-Pressed Coconut Brew", price: "₹190", desc: "Specialty cold brew coffee poured over fresh tender coconut water and coconut milk.", tags: ["Best Seller"] },
        { category: "Beverages", name: "Coastal Spiced Cortado", price: "₹160", desc: "Rich double espresso with warm textured milk infused with hints of green Goan cardamom.", tags: [] },
        { category: "Goan Desserts", name: "Traditional Seven-Layer Bebinca", price: "₹210", desc: "Indulgent classic Goan layered coconut pudding served warm with vanilla ice cream.", tags: ["Best Seller"] },
        { category: "Goan Desserts", name: "Creamy Serradura Pudding Bowl", price: "₹180", desc: "Sawdust dessert made with layers of sweetened whipped cream and crushed Marie biscuits.", tags: [] }
      ]
    },
    reviews: [
      { text: "Brings the true coastal soul of Goa right here! The Bebinca and Coconut Brew are superb.", author: "Shailesh G.", role: "Goan Traveler" },
      { text: "Beautiful, vibrant beachy vibes and incredible fish cutlets. Must visit!", author: "Tanya D.", role: "Pune Food Blogger" }
    ]
  },
  "7": {
    theme: "theme-dining",
    layout: "lounge",
    colors: { primary: "#9b59b6", primaryRgb: "155, 89, 182", secondary: "#faf7fc", accent: "#e74c3c", accentRgb: "231, 76, 60", bg: "#09050b" },
    fontPairing: { heading: "'Syne', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "nightlife-lounge",
    menu: {
      categories: ["Artisan Coffee", "Library Snacks", "Warm Teas"],
      items: [
        { category: "Artisan Coffee", name: "Artisanal Hario V60 Pour-Over", price: "₹190", desc: "Hand-poured single-origin Arabica coffee exhibiting light body and floral notes.", tags: ["Chef Special"] },
        { category: "Artisan Coffee", name: "Affogato Al Caffè", price: "₹210", desc: "Double shot of hot espresso poured over a scoop of premium vanilla bean ice cream.", tags: ["Best Seller"] },
        { category: "Library Snacks", name: "Kathaa Special Club Sandwich", price: "₹240", desc: "Triple layered toasted sandwich with fresh cheddar, pesto, veggies, and crisp potato chips.", tags: ["Best Seller"] },
        { category: "Library Snacks", name: "Baked Spinach & Corn Quiche", price: "₹180", desc: "Savory pastry crust filled with creamy spinach, sweet corn kernels, and melted parmesan.", tags: [] },
        { category: "Warm Teas", name: "Special Kashmiri Kahwa", price: "₹140", desc: "Green tea leaves brewed with real saffron strands, almonds, cinnamon, and cardamom.", tags: [] },
        { category: "Warm Teas", name: "Chamomile Blossom Calming Tea", price: "₹130", desc: "Organic caffeine-free dried chamomile flower tea pot served with wild forest honey.", tags: [] }
      ]
    },
    reviews: [
      { text: "A majestic heritage bungalow filled with books, art, and greenery. The perfect creative escape on FC Road.", author: "Aishwarya R.", role: "Regular Reader" },
      { text: "Spent hours reading here while sipping on their incredible pour-over. Extremely peaceful bungalow garden!", author: "Tanmay B.", role: "Freelance Writer" }
    ]
  },
  "8": {
    theme: "theme-study",
    layout: "minimalist",
    colors: { primary: "#6c5ce7", primaryRgb: "108, 92, 231", secondary: "#fafafa", accent: "#fd79a8", accentRgb: "253, 121, 168", bg: "#08070b" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Artisan Brunch", "Coffee Bar", "Acai Bowls"],
      items: [
        { category: "Artisan Brunch", name: "Sourdough Avocado & Poached Eggs", price: "₹410", desc: "Fresh sourdough topped with organic mashed avocado, two organic poached eggs, and micro-herbs.", tags: ["Best Seller"] },
        { category: "Artisan Brunch", name: "Fluffy Ricotta Buttermilk Pancakes", price: "₹380", desc: "Three fluffy pancakes served with fresh berries, whipped ricotta cheese, and pure organic maple syrup.", tags: ["Chef Special"] },
        { category: "Coffee Bar", name: "Specialty flat White", price: "₹210", desc: "Double shot of single-origin espresso with a thin layer of velvety textured microfoam milk.", tags: ["Best Seller"] },
        { category: "Coffee Bar", name: "Organic Cold Brew Coffee", price: "₹180", desc: "Arabica beans steeped in cold water for 18 hours, presenting low acidity and rich cocoa notes.", tags: [] },
        { category: "Acai Bowls", name: "Green Glow Smoothie Bowl", price: "₹390", desc: "Blended spinach, avocado, kale, green apple, and banana topped with pumpkin seeds and fresh kiwi.", tags: ["Vegan"] },
        { category: "Acai Bowls", name: "Granola Honey Fruit Parfait", price: "₹320", desc: "Layers of Greek yogurt, artisanal honey, mixed fresh seasonal berries, and baked granola.", tags: [] }
      ]
    },
    reviews: [
      { text: "Easily the best Flat White in Koregaon Park. The breakfast platter is incredibly fresh and hearty!", author: "Monica S.", role: "Coffee Connoisseur" },
      { text: "Elegant chic interior, highly skilled baristas, and exceptional vegetarian breakfast selections.", author: "Kabir J.", role: "Weekend regular" }
    ]
  },
  "9": {
    theme: "theme-cafe",
    layout: "minimalist",
    colors: { primary: "#0f3d59", primaryRgb: "15, 61, 89", secondary: "#f4f7f6", accent: "#e5a93c", accentRgb: "229, 169, 60", bg: "#04090c" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Manual Brews", "Espresso Bar", "Bakes"],
      items: [
        { category: "Manual Brews", name: "Hario V60 Pour Over", price: "₹220", desc: "Delicate manual brew method highlighting clean fruit profiles of our single-origin estates.", tags: ["Chef Special"] },
        { category: "Manual Brews", name: "Classic French Press Brew", price: "₹190", desc: "Full-bodied manual immersion brew method extracting rich earthy chocolate profiles.", tags: [] },
        { category: "Espresso Bar", name: "Specialty Spanish Latte", price: "₹250", desc: "Double shot of specialty espresso shaken with fresh textured milk and condensed milk.", tags: ["Best Seller"] },
        { category: "Espresso Bar", name: "Sea Salt Dark Mocha", price: "₹270", desc: "Rich espresso combined with premium melted Belgian dark chocolate, textured milk, and sea salt flakes.", tags: ["Best Seller"] },
        { category: "Bakes", name: "Artisanal Almond Croissant", price: "₹210", desc: "Twice-baked buttery flaky croissant filled with almond frangipane paste and topped with toasted almonds.", tags: [] },
        { category: "Bakes", name: "Smoked Chicken Sourdough Toast", price: "₹340", desc: "Toasted sourdough loaded with smoked chicken breast slices, melted provolone cheese, and garlic aioli.", tags: [] }
      ]
    },
    reviews: [
      { text: "The gold standard of Indian specialty coffee. Roasted to perfection and served beautifully!", author: "Pranav G.", role: "Coffee Enthusiast" },
      { text: "Very modern aesthetic and highly knowledgeable staff. V60 brew here is always flawless.", author: "Shruti K.", role: "Google User" }
    ]
  },
  "10": {
    theme: "theme-dining",
    layout: "vintage",
    colors: { primary: "#8e1c19", primaryRgb: "142, 28, 25", secondary: "#faf4f4", accent: "#e5a93c", accentRgb: "229, 169, 60", bg: "#14100c" },
    fontPairing: { heading: "'Playfair Display', Georgia, serif", body: "'Georgia', serif" },
    filterCategory: "nightlife-lounge",
    menu: {
      categories: ["Parsi Classics", "Diner Bites", "Sweets & Chai"],
      items: [
        { category: "Parsi Classics", name: "Classic Keema Pav Platter", price: "₹290", desc: "Richly spiced slow-cooked minced mutton gravy topped with butter, served hot with soft local pav.", tags: ["Best Seller"] },
        { category: "Parsi Classics", name: "Sali Boti with Roti", price: "₹360", desc: "Slow-cooked sweet and sour lamb chunks stewed with dried apricots and topped with crispy potato matchsticks.", tags: ["Chef Special"] },
        { category: "Diner Bites", name: "Jubilee Double Deck Club Sandwich", price: "₹220", desc: "Classic double layered toastie loaded with grilled chicken, cheese, fried egg, lettuce, and mayo.", tags: ["Best Seller"] },
        { category: "Diner Bites", name: "Crispy Vegetable Cutlet", price: "₹140", desc: "Golden fried seasoned potato and mixed vegetable croquettes served with spicy local coriander dip.", tags: [] },
        { category: "Sweets & Chai", name: "Classic Baked Mawa Cake", price: "₹90", desc: "Rich buttery heritage sponge cake flavored with dry milk solids, cardamoms, and almonds.", tags: ["Best Seller"] },
        { category: "Sweets & Chai", name: "Authentic Hot Parsi Chai", price: "₹50", desc: "Strong black tea brewed with fresh lemongrass, mint leaves, cardamom, and milk.", tags: [] }
      ]
    },
    reviews: [
      { text: "Incredible Parsi hospitality and outstanding Keema Pav. A timeless delight in Pune!", author: "Zubin I.", role: "Regular diner" },
      { text: "Reminds me of retro classic diners. Very nostalgic taste and friendly service.", author: "Nisha T.", role: "Local Guide" }
    ]
  },
  "11": {
    theme: "theme-cafe",
    layout: "playful",
    colors: { primary: "#d63031", primaryRgb: "214, 48, 49", secondary: "#fffbfb", accent: "#ffeaa7", accentRgb: "255, 234, 167", bg: "#0a0a14" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Signature Shakes", "Hot & Cold Coffee", "Snackers"],
      items: [
        { category: "Signature Shakes", name: "Famous Hot Brownie Frappé", price: "₹190", desc: "Ice-blended espresso whipped with fudgy brownie, vanilla ice cream, and thick chocolate syrup.", tags: ["Best Seller"] },
        { category: "Signature Shakes", name: "Lotus Biscoff Premium Shake", price: "₹220", desc: "Decadent creamy milkshake blended with original Lotus Biscoff spread and crushed Biscoff cookies.", tags: ["Chef Special"] },
        { category: "Hot & Cold Coffee", name: "Sweet Hazelnut Cappuccino", price: "₹140", desc: "Frothed hot milk poured over double espresso infused with premium French hazelnut syrup.", tags: ["Best Seller"] },
        { category: "Hot & Cold Coffee", name: "Iced Caramel Macchiato", price: "₹160", desc: "Rich espresso poured over vanilla syrup, cold milk, ice, and finished with thick caramel grid.", tags: [] },
        { category: "Snackers", name: "Toasted Cheese Garlic Bread", price: "₹130", desc: "Fresh French baguette slices baked with garlic butter, fresh parsley, and loaded mozzarella cheese.", tags: [] },
        { category: "Snackers", name: "Spicy Paneer Makhani Pocket", price: "₹140", desc: "Flaky baked puff pastry filled with creamy, spicy butter paneer cottage cheese gravy.", tags: [] }
      ]
    },
    reviews: [
      { text: "My absolute go-to place for quick coffee cravings. Brownie Frappe is highly addictive!", author: "Dinesh K.", role: "Student" },
      { text: "Premium specialty coffee taste at super affordable prices. Amazing variety of cold shakes.", author: "Pooja R.", role: "Regular Customer" }
    ]
  },
  "12": {
    theme: "theme-study",
    layout: "organic",
    colors: { primary: "#2980b9", primaryRgb: "41, 128, 185", secondary: "#f4f6f7", accent: "#e67e22", accentRgb: "230, 126, 34", bg: "#09120c" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "artsy-books",
    menu: {
      categories: ["Focus Fuel", "Study Bites", "Quiet Teas"],
      items: [
        { category: "Focus Fuel", name: "Double Shot Espresso", price: "₹120", desc: "Highly concentrated intense double espresso shot extracted from dark roasted Arabica beans.", tags: ["Best Seller"] },
        { category: "Focus Fuel", name: "Cold Brew Espresso Lemon Tonic", price: "₹190", desc: "Slow-steeped cold brew mixed with premium carbonated tonic water, ice, and lemon slice.", tags: ["Chef Special"] },
        { category: "Study Bites", name: "Workspace Grilled Veg Toastie", price: "₹180", desc: "Toasted bread stuffed with grilled bell peppers, zucchini, onions, melted cheese, and herb pesto.", tags: ["Best Seller"] },
        { category: "Study Bites", name: "Soft Baked Oat & Raisin Cookie", price: "₹95", desc: "Giant freshly baked chewy cookie loaded with whole organic oats, raisins, and brown sugar.", tags: [] },
        { category: "Quiet Teas", name: "Spiced Masala Chai Brew Pot", price: "₹140", desc: "A steaming pot of strong milk tea brewed with ginger, cardamoms, cinnamon, and cloves.", tags: [] },
        { category: "Quiet Teas", name: "Organic Jasmine Green Tea Pot", price: "₹130", desc: "Delicate light-bodied green tea leaves scented with fragrant organic jasmine blossoms.", tags: [] }
      ]
    },
    reviews: [
      { text: "A blessing for freelancers and students. High-speed Wi-Fi, quiet environment, and great coffee!", author: "Manish J.", role: "Freelancer" },
      { text: "Beautiful collection of books and extremely comfortable workstation tables. Highly productive vibe.", author: "Divya D.", role: "Postgrad Student" }
    ]
  },
  "13": {
    theme: "theme-dining",
    layout: "organic",
    colors: { primary: "#27ae60", primaryRgb: "39, 174, 96", secondary: "#f9fbf9", accent: "#f1c40f", accentRgb: "241, 196, 15", bg: "#09120c" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "nightlife-lounge",
    menu: {
      categories: ["Italian Plates", "Canopy Bites", "Mocktails"],
      items: [
        { category: "Italian Plates", name: "Wood-Fired Pesto & Cheese Pizza", price: "₹440", desc: "Thin-crust Neapolitan pizza base topped with home basil pesto sauce, fresh mozzarella, and pine nuts.", tags: ["Chef Special"] },
        { category: "Italian Plates", name: "Creamy Fettuccine Pasta Alfredo", price: "₹390", desc: "Flat ribbon pasta tossed in rich butter, heavy garlic cream, parmesan cheese, and sautéed mushrooms.", tags: ["Best Seller"] },
        { category: "Canopy Bites", name: "Treehouse Tomato Bruschetta", price: "₹220", desc: "Grilled garlic sourdough slices topped with diced plum tomatoes, olive oil, fresh garlic, and basil.", tags: [] },
        { category: "Canopy Bites", name: "Golden Cheese Stuffed Mushrooms", price: "₹260", desc: "Crispy fried mushroom caps stuffed with seasoned cream cheese, spinach, and garlic.", tags: ["Best Seller"] },
        { category: "Mocktails", name: "Canopy Green Apple Mojito", price: "₹170", desc: "Muddled fresh limes, mint leaves, sweet green apple syrup, sparkling carbonated club soda, and ice.", tags: [] },
        { category: "Mocktails", name: "Garden Passion Fruit Cooler", price: "₹190", desc: "Sweet passion fruit nectar blended with sweet orange juice, coconut syrup, lime juice, and soda.", tags: [] }
      ]
    },
    reviews: [
      { text: "Stunning outdoor garden seating underneath giant leafy trees. The wood-fired pizza is elite!", author: "Sagar L.", role: "Dinner Guest" },
      { text: "The perfect dining ambience in Koregaon Park. Cozy fairy lights, great music, and superb pasta.", author: "Harshita P.", role: "Regular Visitor" }
    ]
  },
  "14": {
    theme: "theme-dining",
    layout: "lounge",
    colors: { primary: "#c0392b", primaryRgb: "192, 57, 43", secondary: "#faf5f5", accent: "#8e44ad", accentRgb: "142, 68, 173", bg: "#05040a" },
    fontPairing: { heading: "'Syne', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "nightlife-lounge",
    menu: {
      categories: ["North Indian", "Continental", "Beverages"],
      items: [
        { category: "North Indian", name: "Premium Butter Chicken Pav Platter", price: "₹380", desc: "Creamy, buttery boneless chicken gravy served hot with two toasted local pavs and onion ring salad.", tags: ["Best Seller"] },
        { category: "North Indian", name: "Special Paneer Lababdar Platter", price: "₹340", desc: "Rich and luscious cottage cheese cubes cooked in spiced tomato onion cream gravy, served with soft pav.", tags: ["Chef Special"] },
        { category: "Continental", name: "Herb Grilled Chicken Breast", price: "₹480", desc: "Succulent grilled chicken breast served with garlic mashed potatoes, sautéed veggies, and rosemary red wine sauce.", tags: ["Best Seller"] },
        { category: "Continental", name: "Creamy Wild Mushroom Risotto", price: "₹390", desc: "Slow cooked Italian arborio rice simmered with wild shiitake mushrooms, truffle oil, and shaved parmesan.", tags: [] },
        { category: "Beverages", name: "Zenzi Sweet Rose Sherbet", price: "₹130", desc: "Nostalgic cooling pink beverage made with organic rose syrup, cold milk, sweet basil seeds, and pistachio.", tags: [] },
        { category: "Beverages", name: "Saffron Cardamom Latte", price: "₹180", desc: "Specialty frothed hot milk beverage infused with organic Kashmiri saffron strands and cardamoms.", tags: [] }
      ]
    },
    reviews: [
      { text: "A fine dining experience inside a cozy cafe structure. Saffron latte and Risotto are outstanding!", author: "Meera D.", role: "Food Critic" },
      { text: "Great hospitality, exquisite presentations, and a highly premium multi-cuisine menu selection.", author: "Aniruddh G.", role: "Regular Diner" }
    ]
  },
  "15": {
    theme: "theme-cafe",
    layout: "playful",
    colors: { primary: "#d35400", primaryRgb: "211, 84, 0", secondary: "#fefcfb", accent: "#2c3e50", accentRgb: "44, 62, 80", bg: "#0a0a14" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Fusion Platters", "Fast Bites", "Milkshakes"],
      items: [
        { category: "Fusion Platters", name: "Creamy Butter Chicken Pasta", price: "₹340", desc: "Penne pasta tossed in rich, buttery local tandoori chicken gravy, loaded with melted mozzarella.", tags: ["Chef Special"] },
        { category: "Fusion Platters", name: "Tandoori Paneer Burger", price: "₹210", desc: "Crispy grilled cottage cheese patty coated in tandoori spices, topped with mint mayo salad.", tags: ["Best Seller"] },
        { category: "Fast Bites", name: "Fusion Loaded Tortilla Nachos", price: "₹180", desc: "Mexican corn chips topped with spiced paneer tikka cubes, warm cheese sauce, salsa, and green chillies.", tags: [] },
        { category: "Fast Bites", name: "Peri Peri Cheese Loaded Fries", price: "₹150", desc: "Golden fried potato fingers dusted in hot African peri peri spice mix, topped with creamy cheese sauce.", tags: ["Best Seller"] },
        { category: "Milkshakes", name: "Premium KitKat Crunch Shake", price: "₹190", desc: "Thick double chocolate milkshake blended with crunchy KitKat bars, topped with whipped cream.", tags: [] },
        { category: "Milkshakes", name: "Sweet Mango Alphonso Shake", price: "₹170", desc: "Rich and creamy milkshake blended with pure pulp of local organic Alphonso mangoes.", tags: [] }
      ]
    },
    reviews: [
      { text: "Superb fusion dishes! The Butter Chicken Pasta is a wonderful, flavorful surprise.", author: "Sumit R.", role: "Food Enthusiast" },
      { text: "Affordable, extremely delicious, and perfect for quick evening snack catchups.", author: "Preeti J.", role: "Local Guide" }
    ]
  },
  "16": {
    theme: "theme-dessert",
    layout: "playful",
    colors: { primary: "#ff4757", primaryRgb: "255, 71, 87", secondary: "#fff5f6", accent: "#2ed573", accentRgb: "46, 213, 115", bg: "#0a0a14" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "desserts-sweets",
    menu: {
      categories: ["Bubble Teas", "Signature Desserts", "Savoury Bites"],
      items: [
        { category: "Bubble Teas", name: "Classic Brown Sugar Boba Tea", price: "₹240", desc: "Sweet assam black milk tea with rich dark brown sugar syrup grid and chewy black tapioca pearls.", tags: ["Best Seller"] },
        { category: "Bubble Teas", name: "Taro Sweet Velvet Bubble Tea", price: "₹260", desc: "Striking purple colored cream milk beverage made with organic taro root powder and tapioca pearls.", tags: ["Chef Special"] },
        { category: "Signature Desserts", name: "Crispy Red Velvet Bubble Waffle", price: "₹222", desc: "Freshly baked hot red velvet waffle bubble loaded with white chocolate syrup and vanilla scoop.", tags: ["Best Seller"] },
        { category: "Signature Desserts", name: "Creamy Nutella Fudge Pancake Stack", price: "₹240", desc: "Stack of three fluffy warm pancakes slathered with rich hazelnut Nutella chocolate paste and banana slice.", tags: [] },
        { category: "Savoury Bites", name: "Spicy Cheese Chilli Toastie", price: "₹140", desc: "Toasted sliced bread baked with garlic butter, shredded green capsicums, chillies, and cheddar.", tags: [] },
        { category: "Savoury Bites", name: "Crispy Fried Chicken Nuggets", price: "₹170", desc: "Golden crumbed seasoned chicken breast nuggets served hot with tangy tomato ketchup dip.", tags: [] }
      ]
    },
    reviews: [
      { text: "Best Boba place in Pune! The Tapioca pearls are perfectly chewy and brown sugar tea is heavenly.", author: "Vidhya K.", role: "Bubble Tea Addict" },
      { text: "Very cute aesthetic, beautiful pink neon lights, and incredibly delicious waffles.", author: "Tripti M.", role: "Dessert Lover" }
    ]
  },
  "17": {
    theme: "theme-dining",
    layout: "lounge",
    colors: { primary: "#9b59b6", primaryRgb: "155, 89, 182", secondary: "#faf7fc", accent: "#e74c3c", accentRgb: "231, 76, 60", bg: "#05040a" },
    fontPairing: { heading: "'Syne', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "nightlife-lounge",
    menu: {
      categories: ["Persian Grills", "Herbal Shisha", "Jazz Brews"],
      items: [
        { category: "Persian Grills", name: "Iranian Chelo Kebab Kobideh", price: "₹590", desc: "Authentic double skewers of spiced minced lamb grilled over charcoal, served with buttered saffron Basmati rice.", tags: ["Best Seller"] },
        { category: "Persian Grills", name: "Joojeh Kebab (Saffron Chicken)", price: "₹480", desc: "Boneless chicken thigh skewers marinated in Persian cardamoms, saffron, and lime juice, grilled over coals.", tags: ["Chef Special"] },
        { category: "Herbal Shisha", name: "Brain Freezer Premium Blend", price: "₹800", desc: "Cooling and refreshing organic nicotine-free herbal shisha molasses with mint and icy menthol notes.", tags: ["Best Seller"] },
        { category: "Herbal Shisha", name: "Double Apple Heritage Molasses", price: "₹800", desc: "Classic anise-sweet double apple flavored non-tobacco herbal shisha blend for smoking pots.", tags: [] },
        { category: "Jazz Brews", name: "Traditional Iranian Black Tea Pot", price: "₹90", desc: "Steaming hot dark Persian black tea served in heritage glass pots with crystallized sugar swizzle sticks.", tags: [] },
        { category: "Jazz Brews", name: "Signature Shisha Cafe Cold Brew", price: "₹190", desc: "Arabica espresso cold steeped with dry mint leaves and sweet lemon slices over ice cubes.", tags: [] }
      ]
    },
    reviews: [
      { text: "A legendary jazz sanctuary in Pune. Cozy Persian carpets, beautiful candlelight, and the Chelo Kebab is unmatched!", author: "Rahul G.", role: "Regular Diner" },
      { text: "Sitting under the green canopy listening to live jazz with a hot glass of Iranian tea is magical.", author: "Priya M.", role: "Jazz Fan" }
    ]
  },
  "18": {
    theme: "theme-dessert",
    layout: "playful",
    colors: { primary: "#ff6348", primaryRgb: "255, 99, 72", secondary: "#fffbf9", accent: "#ff4757", accentRgb: "255, 71, 87", bg: "#0a0a14" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "desserts-sweets",
    menu: {
      categories: ["Waffles", "Pancakes", "Beverages"],
      items: [
        { category: "Waffles", name: "Loaded Triple Chocolate Waffle", price: "₹190", desc: "Warm crispy pocket waffle coated in dark chocolate, milk chocolate, and white chocolate drizzle shavings.", tags: ["Best Seller"] },
        { category: "Waffles", name: "Sweet Banana Caramel Waffle", price: "₹180", desc: "Crispy baked bubble waffle topped with sliced yellow bananas, homemade butterscotch syrup, and vanilla ice.", tags: [] },
        { category: "Pancakes", name: "Decadent Nutella Pancakes Stack", price: "₹220", desc: "Stack of three soft warm pancakes loaded with rich hazelnut Nutella chocolate cream, whipped cream.", tags: ["Best Seller"] },
        { category: "Pancakes", name: "Wild Blueberry Compote Pancakes", price: "₹195", desc: "Fluffy pancakes topped with sweet tangy cooked blueberries and maple syrup syrup.", tags: ["Chef Special"] },
        { category: "Beverages", name: "Double Cream Oreo Milkshake", price: "₹180", desc: "Thick double vanilla shake blended with premium Oreo cookies, topped with whipped cream, cocoa.", tags: [] },
        { category: "Beverages", name: "Rich Hot Cocoa Latte", price: "₹160", desc: "Rich frothed hot milk beverage infused with organic cocoa powder and sweet dark chocolate.", tags: [] }
      ]
    },
    reviews: [
      { text: "Waffles are incredibly crispy on the outside and wonderfully soft on the inside! Loved the Triple Chocolate.", author: "Samir V.", role: "Sweet Tooth" },
      { text: "The ultimate dessert spot in Koregaon Park. Affordable, decadent, and absolutely delightful.", author: "Ritu D.", role: "Google User" }
    ]
  },
  "19": {
    theme: "theme-dessert",
    layout: "organic",
    colors: { primary: "#fd79a8", primaryRgb: "253, 121, 168", secondary: "#fff5f8", accent: "#ffeaa7", accentRgb: "255, 234, 167", bg: "#09120c" },
    fontPairing: { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    filterCategory: "desserts-sweets",
    menu: {
      categories: ["French Entremets", "Artisan Macarons", "Beverages"],
      items: [
        { category: "French Entremets", name: "Signature Hazelnut Praline", price: "₹320", desc: "Layers of crunchy hazelnut dacquoise sponge, sweet praline feuilletine crunch, and rich dark chocolate mousse.", tags: ["Best Seller"] },
        { category: "French Entremets", name: "Vanilla Berry Dome", price: "₹290", desc: "Madagascar vanilla bean mousse dome containing fresh raspberry jelly core and almond biscuit crust.", tags: ["Chef Special"] },
        { category: "Artisan Macarons", name: "Assorted French Macarons Box", price: "₹600", desc: "Luxury box of six handcrafted French macarons in salted caramel, pistachio, rose, and dark chocolate.", tags: ["Best Seller"] },
        { category: "Artisan Macarons", name: "Single Classic Macaron", price: "₹110", desc: "Light and airy almond meringue shell filled with rich chocolate or salted caramel ganache.", tags: [] },
        { category: "Beverages", name: "Premium French Hot Chocolate", price: "₹260", desc: "Thick and indulgent hot chocolate prepared with melted 70% dark Belgian chocolate and organic milk.", tags: [] },
        { category: "Beverages", name: "Single Estate Espresso Tonic", price: "₹240", desc: "Refreshing double shot of single-origin espresso poured over carbonated tonic water, ice, and orange twist.", tags: [] }
      ]
    },
    reviews: [
      { text: "A masterpiece patisserie! The level of craftsmanship in their entremets competes directly with Paris.", author: "Nandini S.", role: "Pastry Chef" },
      { text: "Extremely sleek pastel pink aesthetic. Their French macarons are absolutely authentic and flawless.", author: "Adil M.", role: "Local Guide" }
    ]
  },
  "20": {
    theme: "theme-cafe",
    layout: "vintage",
    colors: { primary: "#16a085", primaryRgb: "22, 160, 133", secondary: "#fafdfc", accent: "#f39c12", accentRgb: "243, 156, 18", bg: "#14100c" },
    fontPairing: { heading: "'Playfair Display', Georgia, serif", body: "'Georgia', serif" },
    filterCategory: "specialty-coffee",
    menu: {
      categories: ["Comfort Food", "Hot Coffee", "Cool Off"],
      items: [
        { category: "Comfort Food", name: "Destiny Special Club Toastie", price: "₹180", desc: "Triple layered toasted bread stuffed with grilled veggies, melted cheese, and green coriander spread.", tags: ["Best Seller"] },
        { category: "Comfort Food", name: "Arrabbiata Red Sauce Pasta", price: "₹240", desc: "Penne pasta cooked in spicy garlic tomato sauce with black olives, bell peppers, and chilli flakes.", tags: [] },
        { category: "Hot Coffee", name: "Classic Frothed Cappuccino", price: "₹130", desc: "Rich double espresso with warm steamed milk and textured foam layer on top.", tags: ["Best Seller"] },
        { category: "Hot Coffee", name: "Cozy Café Latte Mocha", price: "₹150", desc: "Espresso combined with dark chocolate sauce, steamed milk, and sweet vanilla powder.", tags: ["Chef Special"] },
        { category: "Cool Off", name: "Iced Sweet Caramel Latte", price: "₹160", desc: "Specialty double espresso combined with caramel sauce, cold milk, and ice blocks.", tags: [] },
        { category: "Cool Off", name: "Refreshing Mint Lemon Iced Tea", price: "₹110", desc: "Slow brewed black tea leaves shaken with fresh lemon juice, mint leaves, and ice sugar.", tags: [] }
      ]
    },
    reviews: [
      { text: "A cozy little corner. Love their iced caramel coffee and grilled cheese sandwiches!", author: "Amit J.", role: "Regular Visitor" },
      { text: "Quiet, peaceful, and super pocket-friendly. A nice neighborhood spot to chill.", author: "Sanskriti K.", role: "Google User" }
    ]
  }
};

function parseCsv(input) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        field += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(field);
      field = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && next === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function stringifyCsv(rows) {
  return rows.map((row) => row.map(formatCsvField).join(',')).join('\n') + '\n';
}

function formatCsvField(value) {
  const text = String(value ?? '');
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function rowToObject(header, row) {
  return header.reduce((record, key, index) => {
    record[key] = row[index] || '';
    return record;
  }, {});
}

function objectToRow(header, record) {
  return header.map((key) => record[key] || '');
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function clean(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function telLink(phone) {
  const digits = clean(phone).replace(/[^0-9+]/g, '');
  return digits ? `tel:${digits}` : '';
}

function whatsappLink(phone, businessName) {
  const digits = clean(phone).replace(/[^0-9]/g, '');
  if (!digits) return '';
  const international = digits.length === 10 ? `91${digits}` : digits;
  const message = encodeURIComponent(`Hi ${businessName}, I saw this gorgeous demo website you created for us! I would love to discuss custom additions and a domain launch.`);
  return `https://wa.me/${international}?text=${message}`;
}

function makeUniqueSlug(baseSlug, used) {
  let slug = baseSlug || 'client';
  let suffix = 2;
  while (used.has(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
  used.add(slug);
  return slug;
}

function getPositioning(lead) {
  const name = clean(lead['Business Name']);
  const note = clean(lead.Notes).toLowerCase();
  const category = clean(lead.Category) || 'Cafe';

  if (category.toLowerCase().includes('pet') || note.includes('pet')) {
    return {
      headline: 'A beautiful, warm digital lounge for pet lovers and cafe guests.',
      description: `${name} will turn local search attention into packed tables with a gorgeous landing page showcasing pet rules, play areas, and food for both humans and pups.`,
      features: ['Pet-friendly experiences', 'Double-sided menus (Humans & Pets)', 'Quick WhatsApp click reservation']
    };
  }

  if (note.includes('co-working') || note.includes('book cafe') || name.toLowerCase().includes('book') || name.toLowerCase().includes('vibe')) {
    return {
      headline: 'A serene workspace and library sanctuary for readers and creators.',
      description: `${name} can showcase its cozy bungalow architecture, book collections, and silent co-working zones in one seamless experience with direct call and maps actions.`,
      features: ['Workspace & focus table layout', 'Bungalow aesthetic highlights', 'Direct Google Maps integrations']
    };
  }

  if (note.includes('expired') || note.includes('dns') || note.includes('redirecting') || note.includes('shopify')) {
    return {
      headline: 'A premium, modern refresh for your digital storefront.',
      description: `${name} can use this reliable, lightning-fast design to restore trust, avoid redirect errors, and offer customers a mobile-friendly menu they can load instantly.`,
      features: ['Aesthetic modern look', 'Zero load-time menu blocks', 'Verified call and chat actions']
    };
  }

  if (category.toLowerCase().includes('dessert') || category.toLowerCase().includes('waffle') || name.toLowerCase().includes('waffle') || name.toLowerCase().includes('piatto')) {
    return {
      headline: 'An elegant visual catalog for exquisite sweets and desserts.',
      description: `${name} can use this premium photo-led design to turn digital visits into immediate sugar cravings, featuring handcrafted pastries and direct ordering shortcuts.`,
      features: ['Pastry craftsmanship gallery', 'Artisanal sweet menus', 'Click-to-order WhatsApp flow']
    };
  }

  return {
    headline: 'A gorgeous, responsive web showcase built to drive local visits.',
    description: `${name} can easily turn daily Google Maps profile visitors into active table enquiries, featuring signature dishes, frothed drinks, and direct contact buttons.`,
    features: ['Signature coffee highlights', 'Direct-to-call mobile actions', 'Ambient, experience-led design']
  };
}

function getOpportunity(lead) {
  const note = clean(lead.Notes);
  const lowerNote = note.toLowerCase();
  const hasWebsite = clean(lead['Has Website?']).toLowerCase();
  if (lowerNote.includes('expired') || lowerNote.includes('dns') || lowerNote.includes('redirecting')) {
    return 'Your current web domain seems to have expired or has configuration errors. This demo showcases a pristine, high-converting launch concept.';
  }
  if (hasWebsite && hasWebsite !== 'no') {
    return 'Your existing website layout feels slightly outdated on mobile viewports. This design is built with modern glassmorphism, tailored specifically to Pune cafes.';
  }
  if (lowerNote.includes('instagram') || lowerNote.includes('facebook')) {
    return 'You have a great social media following! This landing page acts as a central home to convert those followers into direct reservations and calls.';
  }
  if (lowerNote.includes('review') || lowerNote.includes('bad') || lowerNote.includes('less')) {
    return 'Google reviews can be converted into solid gold by linking visitors to a beautiful menu board and frothed beverages in a click.';
  }
  if (note) return note;
  return 'Most local cafe discoveries happen on phones. This landing page is meticulously designed to load in under a second and look phenomenal on mobile.';
}

function initialsFor(name) {
  return clean(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function imageSetFor(lead) {
  const note = clean(lead.Notes).toLowerCase();
  const name = clean(lead['Business Name']).toLowerCase();
  const category = clean(lead.Category).toLowerCase();

  let type = 'cafe';
  if (category.includes('pet') || note.includes('pet')) {
    type = 'pet';
  } else if (category.includes('book') || category.includes('coworking') || note.includes('working') || name.includes('book')) {
    type = 'study';
  } else if (category.includes('restaurant') || category.includes('shisha') || category.includes('fusion') || name.includes('shisha') || name.includes('zenzi')) {
    type = 'dining';
  } else if (category.includes('dessert') || category.includes('waffle') || name.includes('waffle') || name.includes('piatto') || name.includes('hug')) {
    type = 'dessert';
  }

  return imageLibrary[type] || imageLibrary.cafe;
}

function getStats(lead) {
  const hasWebsite = clean(lead['Has Website?']) || 'No';
  const hasGoogle = clean(lead['Has Google Profile?']) || 'Yes';
  const priority = clean(lead.Priority) || 'Medium';
  return [
    { value: hasWebsite, label: 'Has Website?' },
    { value: hasGoogle, label: 'Google Profile' },
    { value: priority, label: 'Pitch Priority' }
  ];
}

// RENDER FUNCTION GENERATING 5 TOTALLY UNIQUE SKELETONS
function renderPage(lead, recordId) {
  const name = clean(lead['Business Name']);
  const category = clean(lead.Category) || 'Cafe';
  const city = clean(lead.City) || 'Pune';
  const country = clean(lead.Country) || 'India';
  const phone = clean(lead.Phone);
  const email = clean(lead.Email);
  const mapsUrl = clean(lead['Google Maps/Sources Links']);
  const services = clean(lead['Services to Pitch']) || 'Website + WhatsApp Bot + Online Menu';
  const positioning = getPositioning(lead);
  const callHref = telLink(phone);
  const waHref = whatsappLink(phone, name);
  const images = imageSetFor(lead);
  const opportunity = getOpportunity(lead);
  const stats = getStats(lead);

  const defaultBrand = {
    theme: "theme-cafe",
    layout: "minimalist",
    colors: { primary: "#ff9f45", primaryRgb: "255, 159, 69", secondary: "#fffaf2", accent: "#ef476f", accentRgb: "239, 71, 111", bg: "#090706" },
    fontPairing: { heading: "'Playfair Display', Georgia, serif", body: "'Inter', sans-serif" },
    menu: {
      categories: ["Specialty Coffee", "Quick Bites", "Desserts"],
      items: [
        { category: "Specialty Coffee", name: "Classic Pour Over", price: "₹180", desc: "Single-origin Arabica beans slow-brewed to perfection, exhibiting floral and tea notes.", tags: ["Chef Special"] },
        { category: "Specialty Coffee", name: "Premium Flat White", price: "₹210", desc: "Double shot espresso poured under thin frothed velvety milk.", tags: ["Best Seller"] }
      ]
    },
    reviews: [
      { text: "Absolutely loved the warm vibe, extremely polite staff, and the coffee was exceptional!", author: "Sahil K.", role: "Local Guide" }
    ]
  };

  const brand = customBranding[String(recordId)] || defaultBrand;
  const layout = brand.layout || "minimalist";

  // SKELETON BUILDER BASED ON DEDICATED LAYOUT TYPE
  let heroMarkup = "";
  if (layout === "minimalist") {
    heroMarkup = `
      <section class="hero">
        <div class="hero-copy reveal-in">
          <p class="eyebrow">${escapeHtml(category)} · ${escapeHtml(city)}</p>
          <h1>${escapeHtml(name)}</h1>
          <p class="hero-text">${escapeHtml(positioning.headline)}</p>
          <div class="cta-row">
            ${callHref ? `<a class="button primary" href="${escapeHtml(callHref)}">Call ${escapeHtml(phone)}</a>` : ''}
            ${waHref ? `<a class="button" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">WhatsApp Chat</a>` : ''}
            ${mapsUrl ? `<a class="button ghost" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Google Maps</a>` : ''}
          </div>
          
          <!-- Specialized Widget A: Single-Origin Manual Brew Guide -->
          <div class="minimalist-brew-guide reveal-in delay-2">
            <strong>Specialty Extraction Matrix</strong>
            <div class="brew-guide-grid">
              <div class="brew-step"><strong>V60 Pour</strong><span>3:00 min / 94°C / Light Body</span></div>
              <div class="brew-step"><strong>Aeropress</strong><span>2:00 min / 90°C / Bold Sweet</span></div>
              <div class="brew-step"><strong>Cold Brew</strong><span>18 hr steep / Low Acidity</span></div>
            </div>
          </div>
        </div>
        <div class="hero-panel reveal-in delay-1" style="background-image: url('${escapeHtml(images.gallery)}'); background-size: cover; background-position: center; min-height: 500px;">
        </div>
      </section>
    `;
  } else if (layout === "vintage") {
    heroMarkup = `
      <section class="hero">
        <div class="reveal-in" style="display: flex; flex-direction: column; align-items: center;">
          <p class="eyebrow">Established in ${escapeHtml(city)}</p>
          <h1>${escapeHtml(name)}</h1>
          <p class="hero-text">${escapeHtml(positioning.headline)}</p>
          <div class="cta-row">
            ${callHref ? `<a class="button primary" href="${escapeHtml(callHref)}">Call ${escapeHtml(phone)}</a>` : ''}
            ${waHref ? `<a class="button" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">WhatsApp Enquiry</a>` : ''}
            ${mapsUrl ? `<a class="button ghost" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Find on Map</a>` : ''}
          </div>
          
          <!-- Specialized Widget B: Cozy Chalkboard Specials Board -->
          <div class="vintage-chalkboard reveal-in delay-2">
            <div class="chalkboard-title">Today's Rustic Specials</div>
            <div class="chalkboard-grid">
              <div class="chalkboard-item">
                <h4>Traditional Filter Brew <span>₹50</span></h4>
                <p>Strong brass frothed chicory coffee prepared standard local style.</p>
              </div>
              <div class="chalkboard-item">
                <h4>Hot Bun Maska <span>₹90</span></h4>
                <p>Spongy baked bun stuffed with layers of rich salted Amul butter.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  } else if (layout === "organic") {
    heroMarkup = `
      <section class="hero">
        <div class="hero-copy reveal-in">
          <p class="eyebrow">🌿 ${escapeHtml(category)} · ${escapeHtml(city)}</p>
          <h1>${escapeHtml(name)}</h1>
          <p class="hero-text">${escapeHtml(positioning.headline)}</p>
          <div class="cta-row">
            ${callHref ? `<a class="button primary" href="${escapeHtml(callHref)}">Call ${escapeHtml(phone)}</a>` : ''}
            ${waHref ? `<a class="button" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">WhatsApp Chat</a>` : ''}
            ${mapsUrl ? `<a class="button ghost" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Google Maps</a>` : ''}
          </div>
          
          <!-- Specialized Widget C: Wellness Ingredients Meter -->
          <div class="organic-wellness-guide reveal-in delay-2">
            <h3>Foliage Ingredients Transparency</h3>
            <div class="wellness-bar-row">
              <div class="wellness-bar-info"><span>Organic Matcha Antioxidants</span><span>95%</span></div>
              <div class="wellness-bar-bg"><div class="wellness-bar-fill" style="width: 95%;"></div></div>
            </div>
            <div class="wellness-bar-row">
              <div class="wellness-bar-info"><span>Gluten-Free Almond Flour Sourdough</span><span>85%</span></div>
              <div class="wellness-bar-bg"><div class="wellness-bar-fill" style="width: 85%;"></div></div>
            </div>
          </div>
        </div>
        <div class="hero-panel reveal-in delay-1" style="border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; background-image: url('${escapeHtml(images.hero)}'); background-size: cover; background-position: center; min-height: 480px;">
        </div>
      </section>
    `;
  } else if (layout === "playful") {
    heroMarkup = `
      <section class="hero">
        <div class="hero-copy reveal-in">
          <p class="eyebrow">🎈 ${escapeHtml(category)} · ${escapeHtml(city)}</p>
          <h1>${escapeHtml(name)}</h1>
          <p class="hero-text">${escapeHtml(positioning.headline)}</p>
          <div class="cta-row">
            ${callHref ? `<a class="button primary" href="${escapeHtml(callHref)}">Call ${escapeHtml(phone)}</a>` : ''}
            ${waHref ? `<a class="button" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">WhatsApp Chat</a>` : ''}
            ${mapsUrl ? `<a class="button ghost" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Google Maps</a>` : ''}
          </div>
          
          <!-- Specialized Widget D: Custom Toppings Builder -->
          <div class="playful-fun-box reveal-in delay-2">
            <h3>Special Waffle Customizer</h3>
            <p>Select toppings and customize your perfect sweet plate!</p>
            <div class="fun-bubbles-grid">
              <div class="fun-bubble">🍫 Whipped Nutella</div>
              <div class="fun-bubble">🍓 Fresh Strawberries</div>
              <div class="fun-bubble">🧇 Double Cream Waffle</div>
              <div class="fun-bubble">🍯 Pure Maple Syrup</div>
            </div>
          </div>
        </div>
        <div class="hero-panel reveal-in delay-1" style="background-image: url('${escapeHtml(images.detail)}'); background-size: cover; background-position: center; min-height: 460px;">
        </div>
      </section>
    `;
  } else if (layout === "lounge") {
    heroMarkup = `
      <section class="hero">
        <div class="reveal-in" style="display: flex; flex-direction: column; align-items: center;">
          <p class="eyebrow">🌙 Nightlife & Lounge · ${escapeHtml(city)}</p>
          <h1>${escapeHtml(name)}</h1>
          <p class="hero-text">${escapeHtml(positioning.headline)}</p>
          <div class="cta-row">
            ${callHref ? `<a class="button primary" href="${escapeHtml(callHref)}">Call ${escapeHtml(phone)}</a>` : ''}
            ${waHref ? `<a class="button" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">WhatsApp Chat</a>` : ''}
            ${mapsUrl ? `<a class="button ghost" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Google Maps</a>` : ''}
          </div>
          
          <!-- Specialized Widget E: Signature Evening Pairing Guide -->
          <div class="hero-panel reveal-in delay-2" style="margin-top: 40px; width: 100%; max-width: 800px;">
            <div class="lounge-experience-widget">
              <h3>Signature Evening Pairings</h3>
              <div class="pairings-grid">
                <div class="pairing-card">
                  <strong>Iranian Chelo Kebab & Black Tea</strong>
                  <p>Charcoal minced lamb skewers paired with slow-steeped cardamom hot black tea.</p>
                </div>
                <div class="pairing-card">
                  <strong>Coconut Cold Brew & Sea Salt Truffle</strong>
                  <p>Slow steeped single-origin coffee over fresh coconut milk alongside salted chocolates.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(name)} | Responsive Custom Site</title>
  <meta name="description" content="A custom-branded high-fidelity landing page for ${escapeHtml(name)} in ${escapeHtml(city)}.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Outfit:wght@500;700;800;900&family=Syne:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../assets/css/styles.css">
  
  <style>
    :root {
      --primary: ${brand.colors.primary};
      --primary-rgb: ${brand.colors.primaryRgb};
      --secondary: ${brand.colors.secondary};
      --accent: ${brand.colors.accent};
      --accent-rgb: ${brand.colors.accentRgb};
      --bg: ${brand.colors.bg};
      --font-heading: ${brand.fontPairing.heading};
      --font-body: ${brand.fontPairing.body};
    }
  </style>
</head>
<body class="layout-${escapeHtml(layout)}">

  <!-- Ambient Glowing Orbs -->
  <div class="ambient-orb ambient-orb-1"></div>
  <div class="ambient-orb ambient-orb-2"></div>

  <!-- Header -->
  <header class="site-header reveal-in">
    <a class="brand" href="../../" aria-label="Back to all demos">
      <span>${escapeHtml(initialsFor(name))}</span>
      <strong>${escapeHtml(name)}</strong>
    </a>
    <nav>
      <a href="#experience">Ambience</a>
      <a href="#menu">Menu board</a>
      <a href="#contact">Pitch Details</a>
    </nav>
    <span class="demo-badge">Campaign Pitch</span>
  </header>

  <main>
    <!-- Dynamic Hero Insertion -->
    ${heroMarkup}

    <!-- Stats strip -->
    <section class="stats-strip reveal-in">
      ${stats.map((stat) => `<div><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>`).join('\n      ')}
    </section>

    <!-- Editorial Ambience section -->
    <section id="experience" class="section reveal-in">
      <div class="editorial-grid">
        <div class="editorial-image" style="background-image: url('${escapeHtml(images.hero)}');"></div>
        <div class="editorial-info">
          <p class="eyebrow">Experience-Led Digital Design</p>
          <h2>Crafted for mobile visitors.</h2>
          <p>${escapeHtml(positioning.description)}</p>
          <div class="cta-row">
            ${waHref ? `<a class="button primary" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">Discuss Redesign</a>` : ''}
          </div>
        </div>
      </div>
    </section>

    <!-- Features strip -->
    <section class="section feature-cards reveal-in">
      ${positioning.features.map((feature, idx) => `
        <article class="glass-card feature-card reveal-in delay-${idx + 1}">
          <span>0${idx + 1}</span>
          <h3>${escapeHtml(feature)}</h3>
          <p>Delight your regular customers with a premium, fluid page that loads instantly on mobile networks.</p>
        </article>
      `).join('')}
    </section>

    <!-- Menu Board Section -->
    <section id="menu" class="section reveal-in">
      <div class="section-title">
        <p class="eyebrow">Aesthetic Menu Concept</p>
        <h2>A digital board that matches your taste.</h2>
        <p>Give customers a gorgeous scroll before they step in. Features clickable tabs and hand-crafted pricing tags.</p>
      </div>

      <div class="menu-showcase">
        <!-- Tab buttons -->
        <div class="menu-tabs">
          ${brand.menu.categories.map((cat, idx) => `
            <button class="menu-tab-btn ${idx === 0 ? 'active' : ''}" onclick="switchMenuTab(event, '${escapeHtml(cat.toLowerCase().replace(/\\s+/g, '-'))}')">${escapeHtml(cat)}</button>
          `).join('')}
        </div>

        <!-- Tab contents -->
        ${brand.menu.categories.map((cat, idx) => `
          <div id="${escapeHtml(cat.toLowerCase().replace(/\\s+/g, '-'))}" class="menu-content ${idx === 0 ? 'active' : ''}">
            <div class="menu-list-items">
              ${brand.menu.items.filter(item => item.category === cat).map(item => `
                <div class="menu-item-row">
                  <div class="menu-item-info">
                    <h4>
                      ${escapeHtml(item.name)}
                      ${item.tags.map(tag => `<span class="diet-pill ${tag.toLowerCase().replace(/\\s+/g, '-')}">${escapeHtml(tag)}</span>`).join('')}
                    </h4>
                    <p class="menu-item-desc">${escapeHtml(item.desc)}</p>
                  </div>
                  <div class="menu-item-price">${escapeHtml(item.price)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Testimonials Slider -->
    <section class="section reveal-in">
      <div class="section-title">
        <p class="eyebrow">Customer Voice Concept</p>
        <h2>What Pune loves about your place.</h2>
      </div>

      <div class="review-slider-container">
        <div class="review-track">
          ${brand.reviews.map((rev) => `
            <div class="review-slide">
              <div class="review-box">
                <p class="review-text">"${escapeHtml(rev.text)}"</p>
                <div class="review-author">
                  <div class="review-author-avatar">${escapeHtml(initialsFor(rev.author))}</div>
                  <div class="review-author-info">
                    <strong>${escapeHtml(rev.author)}</strong>
                    <span>${escapeHtml(rev.role)}</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="slider-controls">
          ${brand.reviews.map((_, idx) => `
            <button class="slider-dot ${idx === 0 ? 'active' : ''}" onclick="jumpToSlide(${idx})"></button>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Conversion Grid -->
    <section class="section reveal-in">
      <div class="section-title">
        <p class="eyebrow">Outreach Conversion Strip</p>
        <h2>Outreach highlights for local business growth.</h2>
      </div>
      <div class="conversion-grid">
        <div class="conversion-card">
          <h3>Sticky CTA Placement</h3>
          <p>Important actions like Call, WhatsApp, and Directions sit easy to click on phones.</p>
        </div>
        <div class="conversion-card">
          <h3>Google Map Connection</h3>
          <p>Converts generic Maps clicks directly into frothed bookings and menu checks.</p>
        </div>
        <div class="conversion-card">
          <h3>Ambient Aesthetic</h3>
          <p>High-contrast, customized look that feels premium, not a basic templated box.</p>
        </div>
        <div class="conversion-card">
          <h3>Pulsing WhatsApp Hook</h3>
          <p>Provides a direct chatting assistant trigger to turn visits into immediate chats.</p>
        </div>
      </div>
    </section>

    <!-- Pitch Info Panel -->
    <section id="contact" class="section contact-panel reveal-in">
      <div>
        <p class="eyebrow">Outreach Contact Info</p>
        <h2>Let's build your live website.</h2>
        <p>This is a custom-coded demo website built using details in the leads sheet. Ready to acquire a custom domain and go live.</p>
      </div>
      <div class="contact-info-list">
        ${phone ? `
          <div class="contact-info-item">
            <span class="icon">📞</span>
            <div class="contact-info-detail">
              <strong>Phone Call</strong>
              <a href="${escapeHtml(callHref)}">${escapeHtml(phone)}</a>
            </div>
          </div>
        ` : ''}
        ${email ? `
          <div class="contact-info-item">
            <span class="icon">✉️</span>
            <div class="contact-info-detail">
              <strong>Email Inbox</strong>
              <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
            </div>
          </div>
        ` : ''}
        <div class="contact-info-item">
          <span class="icon">📍</span>
          <div class="contact-info-detail">
            <strong>Business Coordinates</strong>
            ${mapsUrl ? `<a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Open Google Maps Listing</a>` : '<span class="val">Listed in Pune, India</span>'}
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="footer">
    <p>This is an outreach demonstration website concept. All registered names, logos, or marks belong to their respective owners. Content should be verified and approved before launch.</p>
  </footer>

  <!-- Floating WhatsApp Widget -->
  <div class="whatsapp-widget">
    <div class="whatsapp-tooltip">Chat with us directly</div>
    <a class="whatsapp-bubble" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">
      <div class="whatsapp-pulse"></div>
      <div class="whatsapp-badge">1</div>
      <svg viewBox="0 0 448 512">
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
      </svg>
    </a>
  </div>

  <script>
    // Tab switching script
    function switchMenuTab(event, categoryId) {
      const container = event.target.closest('.menu-showcase');
      
      container.querySelectorAll('.menu-tab-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      
      container.querySelectorAll('.menu-content').forEach(sec => {
        sec.classList.remove('active');
      });
      
      event.target.classList.add('active');
      container.querySelector('#' + categoryId).classList.add('active');
    }

    // Testimonial slider script
    let currentSlide = 0;
    const track = document.querySelector('.review-track');
    const dots = document.querySelectorAll('.slider-dot');
    const totalSlides = dots.length;

    function jumpToSlide(slideIndex) {
      currentSlide = slideIndex;
      track.style.transform = 'translateX(-' + (slideIndex * 100) + '%)';
      
      dots.forEach(dot => dot.classList.remove('active'));
      dots[slideIndex].classList.add('active');
    }

    if (totalSlides > 1) {
      setInterval(() => {
        let next = (currentSlide + 1) % totalSlides;
        jumpToSlide(next);
      }, 5000);
    }

    // Scroll reveal observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal-in').forEach((el) => observer.observe(el));
  </script>
</body>
</html>
`;
}

function renderIndex(leads) {
  const heroImage = imageLibrary.cafe.hero;
  
  const totalLeads = leads.length;
  const highPriority = leads.filter(l => clean(l.Priority).toLowerCase() === 'high').length;
  const noWebsite = leads.filter(l => clean(l['Has Website?']).toLowerCase() === 'no').length;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Outreach Demo Websites | Pune Cafes</title>
  <meta name="description" content="A curated directory of responsive demo proposal websites built for 20 local Pune cafe leads.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800;900&family=Playfair+Display:wght@700;800&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
  
  <style>
    :root {
      --primary: #8b5cf6;
      --primary-rgb: 139, 92, 246;
      --secondary: #c4b5fd;
      --accent: #22d3ee;
      --bg: #050505;
      --font-heading: 'Outfit', sans-serif;
      --font-body: 'Inter', sans-serif;
    }
  </style>
</head>
<body class="theme-directory">

  <!-- Ambient Glowing Orbs -->
  <div class="ambient-orb ambient-orb-1"></div>
  <div class="ambient-orb ambient-orb-2"></div>

  <!-- Header -->
  <header class="site-header reveal-in">
    <a class="brand" href="./">
      <span>20</span>
      <strong>Specialty Demos</strong>
    </a>
    <nav>
      <a href="#demos">Portfolio list</a>
      <a href="#contact">About campaign</a>
    </nav>
    <span class="demo-badge">Campaign Dashboard</span>
  </header>

  <main>
    <!-- Directory Hero -->
    <section class="hero directory-hero">
      <div class="hero-copy reveal-in">
        <p class="eyebrow">Pune Cafe Outreach · Leads2026</p>
        <h1>20 Custom Coffee Demos</h1>
        <p class="hero-text">A responsive glassmorphism directory of custom-crafted landing pages. Fully equipped with 5 structurally unique layouts, chalkboard specials, brew guide tables, and ingredients selectors.</p>
      </div>
      <aside class="hero-panel reveal-in delay-1">
        <p class="eyebrow">Outreach Dashboard Metrics</p>
        <h2>Lead Insights</h2>
        <div class="stats-dashboard">
          <div class="stats-card">
            <h3>Total Cafe Demos</h3>
            <div class="number">${totalLeads}</div>
          </div>
          <div class="stats-card">
            <h3>High Priority Pitch</h3>
            <div class="number">${highPriority}</div>
          </div>
          <div class="stats-card">
            <h3>No Web Presence</h3>
            <div class="number">${noWebsite}</div>
          </div>
        </div>
        <div class="mini-pills">
          <span>Search & Filter Installed</span>
          <span>5 Structural Layouts OK</span>
          <span>WhatsApp Trigger Active</span>
        </div>
      </aside>
    </section>

    <!-- Search & Filter Controls -->
    <section class="search-filter-section reveal-in">
      <div class="search-box-container">
        <svg class="search-icon-svg" viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
        <input type="text" id="directorySearch" class="search-input" placeholder="Search cafes by business name or location..." onkeyup="filterCards()">
      </div>
      
      <div class="filter-tabs-container">
        <button class="filter-tab-btn active" onclick="setFilter(event, 'all')">All Concepts</button>
        <button class="filter-tab-btn" onclick="setFilter(event, 'specialty-coffee')">Specialty Coffee</button>
        <button class="filter-tab-btn" onclick="setFilter(event, 'healthy-green')">Healthy & Green</button>
        <button class="filter-tab-btn" onclick="setFilter(event, 'artsy-books')">Artsy & Books</button>
        <button class="filter-tab-btn" onclick="setFilter(event, 'pet-friendly')">Pet Friendly</button>
        <button class="filter-tab-btn" onclick="setFilter(event, 'desserts-sweets')">Desserts & Sweets</button>
        <button class="filter-tab-btn" onclick="setFilter(event, 'nightlife-lounge')">Nightlife & Lounges</button>
      </div>
    </section>

    <!-- Grid List -->
    <section id="demos" class="portfolio-grid">
      ${leads.map((lead) => {
        const name = clean(lead['Business Name']);
        const category = clean(lead.Category) || 'Cafe';
        const priority = clean(lead.Priority) || 'Medium';
        const location = clean(lead.City) || 'Pune';
        const idStr = clean(lead['#']);
        
        const brand = customBranding[idStr] || { filterCategory: "specialty-coffee", layout: "minimalist" };
        
        return `
          <article class="portfolio-card reveal-in" data-name="${escapeHtml(name.toLowerCase())}" data-category="${escapeHtml(brand.filterCategory)}">
            <div class="card-header-row">
              <div class="card-avatar">${escapeHtml(initialsFor(name))}</div>
              <span class="card-priority-pill ${priority.toLowerCase()}">${escapeHtml(priority)} Pitch</span>
            </div>
            <h2>${escapeHtml(name)}</h2>
            <p class="category-loc">${escapeHtml(category)} · ${escapeHtml(location)}</p>
            <p class="card-description">${escapeHtml(getPositioning(lead).headline)} <strong style="color: var(--primary); text-transform: capitalize;">(${escapeHtml(brand.layout)} Style)</strong></p>
            <a class="button primary" href="sites/${escapeHtml(lead['Website Slug'])}/">Open responsive concept</a>
          </article>
        `;
      }).join('\n      ')}
    </section>
  </main>

  <footer id="contact" class="footer">
    <p>Campaign generated from Pune Leads2026 dataset. Individual demo landing pages are created for outreach and must be approved before custom domain launch.</p>
  </footer>

  <script>
    let activeFilter = 'all';

    function setFilter(event, filterVal) {
      document.querySelectorAll('.filter-tab-btn').forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
      
      activeFilter = filterVal;
      filterCards();
    }

    function filterCards() {
      const searchVal = document.getElementById('directorySearch').value.toLowerCase();
      
      document.querySelectorAll('.portfolio-card').forEach(card => {
        const name = card.getAttribute('data-name');
        const cat = card.getAttribute('data-category');
        
        const matchesSearch = name.includes(searchVal);
        const matchesFilter = activeFilter === 'all' || cat === activeFilter;
        
        if (matchesSearch && matchesFilter) {
          card.style.display = 'flex';
          card.classList.add('is-visible');
        } else {
          card.style.display = 'none';
        }
      });
    }

    // Scroll reveal observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal-in').forEach((el) => observer.observe(el));
  </script>
</body>
</html>
`;
}

function copyAssets() {
  fs.cpSync(path.join(assetsDir, 'css'), path.join(distDir, 'assets', 'css'), { recursive: true });
}

function main() {
  const csv = fs.readFileSync(csvPath, 'utf8');
  const rows = parseCsv(csv);
  const headerIndex = rows.findIndex((row) => row[0] === '#');
  if (headerIndex === -1) throw new Error('Could not find CSV header row.');

  const currentHeader = rows[headerIndex];
  const dataRows = rows.slice(headerIndex + 1);
  const outputHeader = [...currentHeader];
  for (const column of ['Website Slug', 'Demo Website Link']) {
    if (!outputHeader.includes(column)) outputHeader.push(column);
  }

  const usedSlugs = new Set();
  const leads = dataRows
    .map((row) => rowToObject(currentHeader, row))
    .filter((record) => /^\d+$/.test(clean(record['#'])) && clean(record['Business Name']) && Number(record['#']) <= 20)
    .map((record) => {
      const slug = makeUniqueSlug(slugify(clean(record['Business Name'])), usedSlugs);
      return {
        ...record,
        'Business Name': clean(record['Business Name']),
        'Website Slug': slug,
        'Demo Website Link': `${baseUrl}/sites/${slug}/`,
      };
    });

  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });
  copyAssets();

  for (const [index, lead] of leads.entries()) {
    const siteDir = path.join(distDir, 'sites', lead['Website Slug']);
    fs.mkdirSync(siteDir, { recursive: true });
    const recordId = clean(lead['#']);
    fs.writeFileSync(path.join(siteDir, 'index.html'), renderPage(lead, recordId));
  }

  fs.writeFileSync(path.join(distDir, 'index.html'), renderIndex(leads));

  const leadByNumber = new Map(leads.map((lead) => [clean(lead['#']), lead]));
  const updatedRows = rows.map((row, index) => {
    if (index === headerIndex) return outputHeader;
    if (index < headerIndex) return row;
    const record = rowToObject(currentHeader, row);
    const updatedLead = leadByNumber.get(clean(record['#']));
    if (!updatedLead) return objectToRow(outputHeader, record);
    return objectToRow(outputHeader, { ...record, ...updatedLead });
  });

  fs.writeFileSync(csvPath, stringifyCsv(updatedRows));
  console.log(`Generated ${leads.length} beautiful structural demo websites in ${path.relative(rootDir, distDir)}.`);
  console.log(`Updated ${path.relative(rootDir, csvPath)} with live demo links.`);
}

main();
