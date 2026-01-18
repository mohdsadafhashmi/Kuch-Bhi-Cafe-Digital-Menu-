// ================= CATEGORIES =================
const categories = [
	{ id: 1, name: "Hot Beverages" },
	{ id: 2, name: "Iced Beverages" },
	{ id: 3, name: "Juices" },
	{ id: 4, name: "Breakfast Bowls" },
	{ id: 5, name: "Toast & Bagel" },
	{ id: 6, name: "Sandwiches" },
	{ id: 7, name: "Burgers" },
	{ id: 8, name: "Starters (Veg)" },
	{ id: 9, name: "Starters (Non-Veg)" },
	{ id: 10, name: "Pasta" },
	{ id: 11, name: "Noodles" },
	{ id: 12, name: "Paratha" },
	{ id: 13, name: "Breakfast Platters" },
	{ id: 14, name: "Main Course" },
	{ id: 15, name: "Thali" },
	{ id: 16, name: "Biryani" },
	{ id: 17, name: "Desserts" },
];

// ================= ITEMS =================
const items = [
	// Hot Beverages
	{ categoryId: 1, name: "Americano", price: 90 },
	{ categoryId: 1, name: "Cappuccino", price: 110 },
	{ categoryId: 1, name: "Café Latte", price: 120 },
	{ categoryId: 1, name: "Hazelnut Latte", price: 140 },
	{ categoryId: 1, name: "Caramel Latte", price: 140 },
	{ categoryId: 1, name: "Strawberry Latte", price: 140 },
	{ categoryId: 1, name: "Cinnamon Choco Latte", price: 140 },
	{ categoryId: 1, name: "Mocha Coffee", price: 160 },

	// Iced Beverages
	{ categoryId: 2, name: "Classic Cold Coffee", price: 160 },
	{ categoryId: 2, name: "Iced Latte", price: 160 },
	{ categoryId: 2, name: "Hazelnut Latte", price: 180 },
	{ categoryId: 2, name: "Caramel Latte", price: 180 },
	{ categoryId: 2, name: "Strawberry Latte", price: 180 },
	{ categoryId: 2, name: "Frappe", price: 190 },
	{ categoryId: 2, name: "Dark Mocha", price: 200 },
	{ categoryId: 2, name: "Affogato", price: 210 },

	// Juices
	{ categoryId: 3, name: "Hangover Fix", price: 70 },
	{ categoryId: 3, name: "Retinol Shot", price: 90 },
	{ categoryId: 3, name: "Digestion", price: 110 },
	{ categoryId: 3, name: "Hydration", price: 110 },
	{ categoryId: 3, name: "ABC Juice", price: 120 },
	{ categoryId: 3, name: "Detox", price: 140 },

	// Breakfast Bowls
	{ categoryId: 4, name: "Fruit Muesli Bowl", price: 110 },
	{ categoryId: 4, name: "Spinach & Fruits Smoothie Bowl", price: 120 },
	{ categoryId: 4, name: "Chocolate & Banana Oats Bowl", price: 120 },
	{ categoryId: 4, name: "Creamy Delight", price: 140 },
	{ categoryId: 4, name: "Mixed Berries Smoothie Bowl", price: 180 },

	// Toast & Bagel
	{ categoryId: 5, name: "Chilli Cheese Toast", price: 80 },
	{ categoryId: 5, name: "Mushroom Toast", price: 90 },
	{ categoryId: 5, name: "Classic Cream Cheese Bagel", price: 100 },
	{ categoryId: 5, name: "Peanut Butter & Honey Bagel", price: 110 },
	{ categoryId: 5, name: "Nutella & Banana Bagel", price: 120 },
	{ categoryId: 5, name: "Avocado Toast", price: 140 },

	// Sandwiches
	{ categoryId: 6, name: "Spinach & Corn Sandwich", price: 100 },
	{ categoryId: 6, name: "Veg Club Sandwich", price: 120 },
	{ categoryId: 6, name: "Chicken Cheese Sandwich", price: 120 },
	{ categoryId: 6, name: "Peri Peri Chicken Sandwich", price: 120 },
	{ categoryId: 6, name: "Paneer Cheese Sandwich", price: 140 },
	{ categoryId: 6, name: "Chicken Club Sandwich", price: 160 },

	// Burgers
	{ categoryId: 7, name: "Aloo Tikki Burger", price: 90 },
	{ categoryId: 7, name: "Paneer Burger", price: 120 },
	{ categoryId: 7, name: "Chicken Burger", price: 140 },
	{ categoryId: 7, name: "Mutton Burger", price: 180 },

	// Starters Veg
	{ categoryId: 8, name: "Onion Rings", price: 70 },
	{ categoryId: 8, name: "French Fries", price: 90 },
	{ categoryId: 8, name: "Peri Peri Fries", price: 110 },
	{ categoryId: 8, name: "Loaded Fries", price: 120 },
	{ categoryId: 8, name: "Veg Cutlet", price: 120 },
	{ categoryId: 8, name: "Gobi Manchurian", price: 120 },
	{ categoryId: 8, name: "Honey Chilli Potato", price: 140 },
	{ categoryId: 8, name: "Mushroom Chilli", price: 140 },
	{ categoryId: 8, name: "Cheese Balls", price: 150 },
	{ categoryId: 8, name: "Paneer Sholay Kebab", price: 160 },
	{ categoryId: 8, name: "Paneer Chilli", price: 160 },

	// Starters Non-Veg
	{ categoryId: 9, name: "Chicken Popcorn", price: 140 },
	{ categoryId: 9, name: "Prawns Popcorn", price: 180 },
	{ categoryId: 9, name: "Chicken Nuggets", price: 140 },
	{ categoryId: 9, name: "Egg Chilli", price: 150 },
	{ categoryId: 9, name: "Fish Kema Tawa Fry", price: 150 },
	{ categoryId: 9, name: "Chicken Chilli", price: 160 },
	{ categoryId: 9, name: "Lemon Chicken", price: 170 },
	{ categoryId: 9, name: "Fish Finger", price: 180 },
	{ categoryId: 9, name: "Chicken Finger", price: 180 },
	{ categoryId: 9, name: "Dragon Chicken", price: 180 },
	{ categoryId: 9, name: "Chicken Lollipop", price: 180 },
	{ categoryId: 9, name: "Chicken Chop", price: 180 },
	{ categoryId: 9, name: "Roasted Prawns", price: 190 },
	{ categoryId: 9, name: "Butter Garlic Prawns", price: 190 },
	{ categoryId: 9, name: "Mutton Pepper Dry", price: 190 },
	{ categoryId: 9, name: "Mutton Ghee Roast", price: 230 },
	{ categoryId: 9, name: "KFC Chicken", price: 260 },
	{ categoryId: 9, name: "Mutton Kemma Ball", price: 270 },

	// Pasta
	{ categoryId: 10, name: "Aglio Olio", price: 150 },
	{ categoryId: 10, name: "White Sauce Pasta", price: 160 },
	{ categoryId: 10, name: "Red Sauce Pasta", price: 160 },
	{ categoryId: 10, name: "Pesto Pasta", price: 180 },

	// Noodles
	{ categoryId: 11, name: "Egg Hakka Noodles", price: 120 },
	{ categoryId: 11, name: "Paneer Hakka Noodles", price: 140 },
	{ categoryId: 11, name: "Chicken Hakka Noodles", price: 160 },

	// Paratha
	{ categoryId: 12, name: "Aloo Paratha", price: 100 },
	{ categoryId: 12, name: "Cheese Paratha", price: 120 },
	{ categoryId: 12, name: "Gobi Paratha", price: 120 },
	{ categoryId: 12, name: "Paneer Paratha", price: 140 },
	{ categoryId: 12, name: "Lachaa with Paneer", price: 140 },
	{ categoryId: 12, name: "Lachaa with Chicken", price: 160 },
	{ categoryId: 12, name: "Chicken Paratha", price: 160 },
	{ categoryId: 12, name: "Chicken Cheese Paratha", price: 180 },

	// Breakfast Platters
	{ categoryId: 13, name: "Classic Veg Platter", price: 180 },
	{ categoryId: 13, name: "Classic Non-Veg Platter", price: 220 },

	// Main Course
	{ categoryId: 14, name: "Cottage Cheese Milanese", price: 180 },
	{ categoryId: 14, name: "Chicken Milanese", price: 210 },

	// Thali
	{ categoryId: 15, name: "Classic Veg Thali", price: 150 },
	{ categoryId: 15, name: "Classic Non-Veg Thali", price: 180 },
	{ categoryId: 15, name: "Maharaj Veg Thali", price: 240 },
	{ categoryId: 15, name: "Maharaja Non-Veg Thali", price: 280 },

	// Biryani
	{ categoryId: 16, name: "Paneer Biryani", price: 140 },
	{ categoryId: 16, name: "Egg Biryani", price: 160 },
	{ categoryId: 16, name: "Chicken Biryani", price: 180 },
	{ categoryId: 16, name: "Mutton Biryani", price: 250 },

	// Desserts
	{ categoryId: 17, name: "Shahi Tukda", price: 70 },
	{ categoryId: 17, name: "Gulab Jamun with Ice Cream", price: 80 },
	{ categoryId: 17, name: "Gajar Halwa with Jamun", price: 100 },
	{ categoryId: 17, name: "Brownie with Ice Cream", price: 120 },
	{ categoryId: 17, name: "Blueberry Cheesecake", price: 160 },
	{ categoryId: 17, name: "Nutella Cheesecake", price: 170 },
	{ categoryId: 17, name: "Biscoff Cheesecake", price: 190 },
];

// ================= RENDER LOGIC =================
const nav = document.getElementById("categories");
const menu = document.getElementById("menu");

categories.forEach((cat, index) => {
	const btn = document.createElement("button");
	btn.textContent = cat.name;
	if (index === 0) btn.classList.add("active");

	btn.onclick = () => {
		document
			.querySelectorAll("nav button")
			.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");
		render(cat.id);
	};

	nav.appendChild(btn);
});

function render(catId) {
	menu.innerHTML = "";
	items
		.filter((i) => i.categoryId === catId)
		.forEach((i) => {
			const d = document.createElement("div");
			d.className = "card";
			d.innerHTML = `<h3>${i.name}</h3><div class="price">₹${i.price}</div>`;
			menu.appendChild(d);
		});
}

render(categories[0].id);
