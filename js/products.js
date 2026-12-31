/*
  BASKETBLOOM - EDITABLE DEMO CONTENT
  ------------------------------------------------------------
  1) Replace the example business details below before publishing.
  2) Set WHATSAPP_NUMBER to the business number with country code.
     India example format: 91XXXXXXXXXX (digits only; no + or spaces).
  3) Product prices and offers below are illustrative sample content.
  4) Update the offers array whenever you want to change the promotions.
     Three offers are displayed each day and rotate automatically.
*/

window.BB_CONFIG = {
  storeName: "BasketBloom",
  tagline: "Your everyday shopping destination",
  whatsappNumber: "918299425741", // Replace with authorised business WhatsApp number.
  phone: "+91 8299425741",       // Replace with store phone number.
  email: "goodlucklkw@gmail.com",
  address: "EB Road, Mogappair East, Chennai, Tamil Nadu - 600037", // Replace with real address.
  hours: "Monday - Sunday: 8:00 AM - 10:00 PM",              // Replace with real hours.
  mapsQuery: "Kamadhenu 1st St, Everest Colony, Mogappair East, Chennai, Tamil Nadu 600037"  // Replace with exact Google Maps address.
};

// 20 common sample products. Prices are illustrative and should be verified locally.
window.BB_PRODUCTS = [
  { id: 1, name: "Red Apples", category: "Fruits", price: 180, unit: "1 kg", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=85", description: "Crisp, sweet and delicious apples." },
  { id: 2, name: "Fresh Bananas", category: "Fruits", price: 60, unit: "1 dozen", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85", description: "Naturally sweet everyday bananas." },
  { id: 3, name: "Juicy Oranges", category: "Fruits", price: 100, unit: "1 kg", image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=900&q=85", description: "Refreshing citrus fruit, full of flavour." },
  { id: 4, name: "Fresh Strawberries", category: "Fruits", price: 160, unit: "250 g", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=85", description: "A bright, sweet treat for any day." },
  { id: 5, name: "Green Grapes", category: "Fruits", price: 120, unit: "500 g", image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=900&q=85", description: "Fresh, juicy grapes for the family." },
  { id: 6, name: "Red Tomatoes", category: "Vegetables", price: 40, unit: "1 kg", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=85", description: "Kitchen-fresh tomatoes for everyday cooking." },
  { id: 7, name: "Farm Potatoes", category: "Vegetables", price: 35, unit: "1 kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85", description: "A versatile staple for every kitchen." },
  { id: 8, name: "Fresh Carrots", category: "Vegetables", price: 50, unit: "1 kg", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=900&q=85", description: "Crunchy carrots selected for freshness." },
  { id: 9, name: "Red Onions", category: "Vegetables", price: 45, unit: "1 kg", image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85", description: "An everyday essential for Indian cooking." },
  { id: 10, name: "Fresh Cucumbers", category: "Vegetables", price: 35, unit: "500 g", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=900&q=85", description: "Cool, crisp cucumbers for salads." },
  { id: 11, name: "Fresh Milk", category: "Dairy", price: 32, unit: "500 ml", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85", description: "A daily dairy essential. Sample listing." },
  { id: 12, name: "Plain Curd", category: "Dairy", price: 35, unit: "400 g", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85", description: "Creamy curd for meals and snacks." },
  { id: 13, name: "Farm Eggs", category: "Dairy", price: 78, unit: "6 pieces", image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?auto=format&fit=crop&w=900&q=85", description: "A convenient everyday kitchen staple." },
  { id: 14, name: "Whole Wheat Bread", category: "Bakery", price: 45, unit: "1 loaf", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85", description: "Soft sliced bread for breakfast and snacks." },
  { id: 15, name: "Basmati Rice", category: "Groceries", price: 115, unit: "1 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85", description: "Aromatic long-grain rice. Sample listing." },
  { id: 16, name: "Whole Wheat Atta", category: "Groceries", price: 55, unit: "1 kg", image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=900&q=85", description: "A pantry essential for everyday rotis." },
  { id: 17, name: "Sunflower Oil", category: "Groceries", price: 155, unit: "1 litre", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85", description: "Cooking oil for your everyday meals." },
  { id: 18, name: "White Sugar", category: "Groceries", price: 48, unit: "1 kg", image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=900&q=85", description: "A pantry staple for tea, coffee and baking." },
  { id: 19, name: "Classic Tea", category: "Beverages", price: 145, unit: "250 g", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85", description: "A comforting cup for your daily routine." },
  { id: 20, name: "Ground Coffee", category: "Beverages", price: 210, unit: "200 g", image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85", description: "Rich coffee aroma for a fresh start." }
];

// Edit these sample promotions whenever you want. The site displays 3 different
// offers each calendar day, rotating through this list automatically.
window.BB_OFFERS = [
  { title: "Fruit Basket Savings", discount: "UP TO 15% OFF", description: "Save on selected seasonal fruits.", code: "FRUIT15", tone: "peach", icon: "🍎" },
  { title: "Breakfast Essentials", discount: "10% OFF", description: "Special savings on selected dairy and bakery picks.", code: "MORNING10", tone: "mint", icon: "🥛" },
  { title: "Pantry Refill Days", discount: "SAVE ₹50", description: "A little extra value on selected grocery staples.", code: "PANTRY50", tone: "butter", icon: "🛒" },
  { title: "Fresh Vegetable Picks", discount: "UP TO 12% OFF", description: "Enjoy offers on selected everyday vegetables.", code: "FRESH12", tone: "mint", icon: "🥕" },
  { title: "Tea-Time Specials", discount: "BUY MORE, SAVE MORE", description: "Explore sample deals on selected beverages and snacks.", code: "TEATIME", tone: "lavender", icon: "☕" },
  { title: "Weekend Family Picks", discount: "SPECIAL PRICES", description: "Discover rotating prices on selected family favourites.", code: "FAMILYDAY", tone: "peach", icon: "💚" }
];
