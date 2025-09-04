"use server";

import { revalidatePath } from "next/cache";

export const addProduct = async (data) => {
  console.log(data, "data");

  // await fetch("http://localhost:4000/products", {
  //   method: "POST",
  //   headers: {
  //     "Content-type": "application/json",
  //   },
  //   body: JSON.stringify(data),
  // });
  // revalidatePath("product");
};
