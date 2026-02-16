const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/Product');

dotenv.config();

connectDB();

const products = [
    {
        name: "Kanchipuram Silk Saree - Maroon",
        price: 4500,
        originalPrice: 5500,
        image: "/assets/product-1.jpg",
        collectionName: "premium",
        fabric: "Pure Silk",
        occasion: "Wedding & Festivities",
        description: "A stunning Kanchipuram silk saree in rich maroon with intricate gold zari work. The temple border design adds traditional elegance, perfect for weddings and special celebrations.",
        details: [
            "Pure Kanchipuram silk",
            "Heavy gold zari border",
            "Temple design motifs",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Dry clean only",
            "Store in muslin cloth",
            "Avoid direct sunlight",
            "Iron on medium heat",
        ],
        stock: 15,
        rating: 4.9,
        reviews: 128,
        category: "Saree"
    },
    {
        name: "Navy Blue Cotton Handloom Saree",
        price: 1250,
        image: "/assets/product-2.jpg",
        collectionName: "handloom",
        fabric: "Handloom Cotton",
        occasion: "Office & Daily Wear",
        description: "Elegant navy blue handloom cotton saree with silver border accents. Perfect for office wear or casual occasions, offering comfort with style.",
        details: [
            "100% handloom cotton",
            "Silver thread border",
            "Lightweight and breathable",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Machine wash cold",
            "Do not bleach",
            "Hang dry in shade",
            "Iron on medium heat",
        ],
        stock: 15,
        rating: 4.7,
        reviews: 89,
        category: "Saree"
    },
    {
        name: "Sage Green Cotton Saree",
        price: 950,
        image: "/assets/product-3.jpg",
        collectionName: "cotton",
        fabric: "Soft Cotton",
        occasion: "Daily Wear",
        description: "A beautiful sage green soft cotton saree with subtle gold zari work. The minimalist design makes it perfect for everyday elegance.",
        details: [
            "Premium soft cotton",
            "Subtle gold zari accents",
            "Lightweight and comfortable",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Machine wash cold",
            "Do not bleach",
            "Hang dry in shade",
            "Iron on low heat",
        ],
        stock: 15,
        rating: 4.8,
        reviews: 156,
        category: "Saree"
    },
    {
        name: "Red Banarasi Silk Saree",
        price: 3800,
        originalPrice: 4200,
        image: "/assets/product-4.jpg",
        collectionName: "premium",
        fabric: "Banarasi Silk",
        occasion: "Wedding & Festivities",
        description: "Traditional red Banarasi silk saree with intricate gold brocade work. The rich vermillion color and detailed craftsmanship make it a timeless choice for special occasions.",
        details: [
            "Pure Banarasi silk",
            "Gold brocade work throughout",
            "Traditional motifs",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Dry clean only",
            "Store in muslin cloth",
            "Avoid direct sunlight",
            "Iron on medium heat",
        ],
        stock: 15,
        rating: 4.9,
        reviews: 203,
        category: "Saree"
    },
    {
        name: "Ivory Chanderi Cotton Saree",
        price: 1450,
        image: "/assets/product-3.jpg",
        collectionName: "handloom",
        fabric: "Chanderi Cotton",
        occasion: "Casual & Office",
        description: "Elegant ivory Chanderi cotton saree with a delicate gold border. The sheer texture and subtle sheen make it perfect for sophisticated occasions.",
        details: [
            "Pure Chanderi cotton silk blend",
            "Delicate gold border",
            "Semi-transparent texture",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Dry clean recommended",
            "Store carefully",
            "Avoid wringing",
            "Iron on low heat",
        ],
        stock: 15,
        rating: 4.6,
        reviews: 67,
        category: "Saree"
    },
    {
        name: "Dusty Rose Daily Wear Saree",
        price: 850,
        image: "/assets/product-2.jpg",
        collectionName: "daily",
        fabric: "Soft Cotton",
        occasion: "Daily Wear",
        description: "A comfortable dusty rose cotton saree perfect for everyday wear. Light, breathable, and easy to maintain.",
        details: [
            "Premium soft cotton",
            "Contrast border design",
            "Ultra-lightweight",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Machine wash cold",
            "Tumble dry low",
            "Easy iron",
        ],
        stock: 15,
        rating: 4.5,
        reviews: 234,
        category: "Saree"
    },
    {
        name: "Teal Mangalagiri Cotton Saree",
        price: 1100,
        image: "/assets/product-3.jpg",
        collectionName: "cotton",
        fabric: "Mangalagiri Cotton",
        occasion: "Office & Casual",
        description: "A vibrant teal Mangalagiri cotton saree with traditional nizam border. Perfect for office wear with its elegant yet understated design.",
        details: [
            "Pure Mangalagiri cotton",
            "Nizam border pattern",
            "Natural dyes",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Hand wash recommended",
            "Dry in shade",
            "Iron on medium heat",
        ],
        stock: 15,
        rating: 4.7,
        reviews: 145,
        category: "Saree"
    },
    {
        name: "Magenta Patola Silk Saree",
        price: 4800,
        image: "/assets/product-1.jpg",
        collectionName: "premium",
        fabric: "Patola Silk",
        occasion: "Wedding & Festivities",
        description: "An exquisite magenta Patola silk saree featuring the traditional double ikat weaving technique. A masterpiece of Gujarat's handloom heritage.",
        details: [
            "Pure Patola silk",
            "Double ikat weave",
            "Traditional geometric patterns",
            "Includes matching blouse piece",
            "Length: 6.3 meters (including blouse)",
        ],
        care: [
            "Dry clean only",
            "Store flat in muslin",
            "Keep away from moisture",
        ],
        stock: 15,
        rating: 5.0,
        reviews: 89,
        category: "Saree"
    }
];

const importData = async () => {
    try {
        await Product.deleteMany();

        await Product.insertMany(products);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
}

const destroyData = async () => {
    try {
        await Product.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
}

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
