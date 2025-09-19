// app/page.tsx
"use client";

import React, { useState } from "react";

type Vendor = {
  id: number;
  name: string;
  products: { id: number; name: string; price: number }[];
};

const vendors: Vendor[] = [
  {
    id: 1,
    name: "Tech Store",
    products: [
      { id: 101, name: "Laptop", price: 1200 },
      { id: 102, name: "Headphones", price: 150 },
    ],
  },
  {
    id: 2,
    name: "Fashion Hub",
    products: [
      { id: 201, name: "T-Shirt", price: 25 },
      { id: 202, name: "Sneakers", price: 90 },
    ],
  },
];

export default function Page() {
  const [cart, setCart] = useState<{ name: string; price: number }[]>([]);

  const addToCart = (product: { name: string; price: number }) => {
    setCart([...cart, product]);
  };

  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>
        🛒 Multi-Vendor Store
      </h1>

      {/* Vendors & Products */}
      {vendors.map((vendor) => (
        <section
          key={vendor.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h2>{vendor.name}</h2>
          <ul>
            {vendor.products.map((p) => (
              <li key={p.id} style={{ margin: "5px 0" }}>
                {p.name} – ${p.price}{" "}
                <button
                  onClick={() => addToCart(p)}
                  style={{
                    background: "black",
                    color: "white",
                    borderRadius: "6px",
                    padding: "2px 6px",
                    marginLeft: "10px",
                  }}
                >
                  Add to Cart
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {/* Cart */}
      <section
        style={{
          marginTop: "20px",
          borderTop: "2px solid #000",
          paddingTop: "10px",
        }}
      >
        <h2>🛍️ Cart</h2>
        {cart.length === 0 ? (
          <p>No items yet.</p>
        ) : (
          <ul>
            {cart.map((item, i) => (
              <li key={i}>
                {item.name} – ${item.price}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
