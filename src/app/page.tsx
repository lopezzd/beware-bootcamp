import Link from "next/link";

import React from "react";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Main Page</h1>
      <p>Welcome to the main page!</p>
      <Link href="/products">Go to products page!</Link>
    </div>
  );
}
