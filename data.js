/*
  Sample content for the PUSHPAK front-end demo.
  Replace this file with data from a protected API for a real product.
*/
window.PUSHPAK_DATA = {
  categories: [
    { name: "Agriculture & Grains", icon: "🌾" },
    { name: "Fruits & Vegetables", icon: "🥭" },
    { name: "Food & Grocery", icon: "🫙" },
    { name: "Construction Materials", icon: "🧱" },
    { name: "Textiles & Clothing", icon: "🧵" },
    { name: "Industrial & Raw Materials", icon: "⚙" },
    { name: "Electronics & Electricals", icon: "🔌" },
    { name: "Furniture & Home Products", icon: "🪑" }
  ],
  products: [
    {
      id: 1, name: "BPT Steam Rice", category: "Agriculture & Grains", seller: "Lakshmi Agro Traders",
      location: "Ravulapalem, AP", price: 45, unit: "kg", minimumQty: 100, minimumLabel: "100 kg",
      stockQty: 5000, stockUnit: "kg", rating: 4.9, badge: "New harvest", verified: true,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=82",
      description: "Freshly milled BPT steam rice. Clean grain, consistent quality, bulk packing available."
    },
    {
      id: 2, name: "Red Onions · Grade A", category: "Fruits & Vegetables", seller: "Sri Venkateswara Farms",
      location: "Guntur, AP", price: 24, unit: "kg", minimumQty: 250, minimumLabel: "250 kg",
      stockQty: 2800, stockUnit: "kg", rating: 4.8, badge: "Best price", verified: true,
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=82",
      description: "Sorted Grade A red onions from a local grower. Confirm harvest and packing details directly."
    },
    {
      id: 3, name: "Fresh Cavendish Bananas", category: "Fruits & Vegetables", seller: "Green Valley Produce",
      location: "West Godavari, AP", price: 38, unit: "kg", minimumQty: 200, minimumLabel: "200 kg",
      stockQty: 1600, stockUnit: "kg", rating: 4.7, badge: "Fresh stock", verified: true,
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=82",
      description: "Uniform green Cavendish bunches, suitable for wholesale distribution and ripening."
    },
    {
      id: 4, name: "Cold-Pressed Groundnut Oil", category: "Food & Grocery", seller: "Annapurna Foods",
      location: "Vijayawada, AP", price: 180, unit: "L", minimumQty: 50, minimumLabel: "50 L",
      stockQty: 420, stockUnit: "L", rating: 4.9, badge: "Popular", verified: true,
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=82",
      description: "Small-batch groundnut oil in sealed cans. Ask the seller about pack sizes and applicable food credentials."
    },
    {
      id: 5, name: "OPC 53 Grade Cement", category: "Construction Materials", seller: "Coastal Build Supply",
      location: "Kakinada, AP", price: 390, unit: "bag", minimumQty: 100, minimumLabel: "100 bags",
      stockQty: 1200, stockUnit: "bags", rating: 4.6, badge: "Ready stock", verified: true,
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=82",
      description: "Bulk cement supply for construction projects. Confirm brand, batch and delivery details with the seller."
    },
    {
      id: 6, name: "Cotton Grey Fabric Roll", category: "Textiles & Clothing", seller: "Sree Lakshmi Textiles",
      location: "Guntur, AP", price: 155, unit: "m", minimumQty: 100, minimumLabel: "100 m",
      stockQty: 3400, stockUnit: "m", rating: 4.8, badge: "Bulk available", verified: true,
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82",
      description: "Mill-finished cotton fabric in bulk rolls. Request GSM and swatch details before confirming."
    },
    {
      id: 7, name: "TMT Steel Bars · 12 mm", category: "Industrial & Raw Materials", seller: "Delta Steel House",
      location: "Visakhapatnam, AP", price: 62, unit: "kg", minimumQty: 500, minimumLabel: "500 kg",
      stockQty: 8000, stockUnit: "kg", rating: 4.7, badge: "Verified source", verified: true,
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=82",
      description: "12 mm TMT reinforcement bars for construction and fabrication. Confirm grade and mill documents with the seller."
    },
    {
      id: 8, name: "Three-Phase Motor · 5 HP", category: "Electronics & Electricals", seller: "Sai Industrial Mart",
      location: "Hyderabad, TS", price: 18900, unit: "each", minimumQty: 2, minimumLabel: "2 units",
      stockQty: 18, stockUnit: "units", rating: 4.8, badge: "Business pick", verified: true,
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=82",
      description: "Industrial motor supply for workshops and facilities. Confirm model, warranty and power specifications."
    },
    {
      id: 9, name: "Sheesham Dining Chair", category: "Furniture & Home Products", seller: "Riverbend Woodworks",
      location: "Rajahmundry, AP", price: 5800, unit: "piece", minimumQty: 4, minimumLabel: "4 pieces",
      stockQty: 36, stockUnit: "pieces", rating: 4.9, badge: "Made to order", verified: true,
      image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=82",
      description: "Solid wood dining chair with a natural finish. Ask about finish options and lead time."
    }
  ],
  vehicles: [
    { id: 101, name: "Mini truck", type: "Pickup", capacityKg: 750, location: "Ravulapalem", distanceKm: 6, plate: "AP 05 •••• 42", status: "Approved", active: true, subscriptionPaid: true, company: "Coastal Cargo" },
    { id: 102, name: "Small truck", type: "Goods carrier", capacityKg: 3000, location: "Ravulapalem", distanceKm: 9, plate: "AP 05 •••• 81", status: "Approved", active: true, subscriptionPaid: true, company: "Delta Roadways" },
    { id: 103, name: "Medium truck", type: "Goods carrier", capacityKg: 7000, location: "Vijayawada", distanceKm: 38, plate: "AP 16 •••• 16", status: "Approved", active: true, subscriptionPaid: true, company: "Sri Sai Transports" },
    { id: 104, name: "Large truck", type: "Lorry", capacityKg: 16000, location: "Rajahmundry", distanceKm: 62, plate: "AP 05 •••• 57", status: "Pending review", active: false, subscriptionPaid: false, company: "Riverbend Logistics" },
    { id: 105, name: "Medium truck", type: "Goods carrier", capacityKg: 5000, location: "Ravulapalem", distanceKm: 14, plate: "AP 05 •••• 09", status: "Approved", active: false, subscriptionPaid: false, company: "Godavari Movers" }
  ],
  orders: [
    { id: "PP-2401", date: "Sample order", buyer: "Demo Buyer", seller: "Lakshmi Agro Traders", productIds: [1], status: "Completed", platformFee: 10, reviewByBuyer: false, reviewBySeller: false, demo: true }
  ],
  verificationQueue: [
    { id: "V-01", name: "Green Valley Produce", type: "Seller", location: "West Godavari, AP", status: "Pending review" },
    { id: "V-02", name: "Riverbend Logistics", type: "Transporter", location: "Rajahmundry, AP", status: "Pending review" },
    { id: "V-03", name: "Annapurna Foods", type: "Seller", location: "Vijayawada, AP", status: "Pending review" }
  ]
};
