import React from "react";
import Products from "../components/Products";
import Orders from "../components/Orders";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <Products />
      <Orders />
    </div>
  );
}