"use client";

import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    alert("Registered!");
  };

  return (
    <section className="py-20 px-10 text-center">
      <h2 className="text-4xl font-bold mb-6">Register</h2>
      <input
        className="p-3 rounded text-black"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="ml-4 px-6 py-3 bg-green-500 rounded"
      >
        Submit
      </button>
    </section>
  );
}