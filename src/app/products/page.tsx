
import Link from "next/link";
import React from "react"

import { Button } from "@/components/ui/button";

const Products = () => {


  return (
    <div>
      <Button></Button>
      <Link href={"/"}>
      </Link>
      <h1 className="text-2xl  font-bold px-2">Products Page</h1>
      <p>Welcome to the products page!</p>
    </div>
  );
}

export default Products;