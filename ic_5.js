// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";

// 1
function getCategoryDiscount(category) {
    for (let product of products) {
        let discount = 0;

        switch (product.category) {
            case "gear":
                discount = .10;
                break;
            case "appaerl":
                discount = .15;
                break;
            case "snacks":
                discount = .08;
            case "access":
                discount = 0.5;
                break;
                default: 0;
                    discount = 0;
        };
    }
}