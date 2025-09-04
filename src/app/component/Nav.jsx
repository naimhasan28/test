import React from "react";
import Link from "next/link";

const Nav = () => {
  return (
    <div>
      <ul>
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/add-products"}>Add Products</Link>
        </li>
      </ul>
    </div>
  );
};

export default Nav;
