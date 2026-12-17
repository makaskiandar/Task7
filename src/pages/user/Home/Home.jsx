import { useState } from "react";
import Hero from "../../../Components/Hero/Hero";
import Categories from "../../../Components/Categories/Categories";
import Products from "../../../Components/Products/Products";
import About from "../../../Components/About/About";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleSelect = (id) => {
    setSelectedCategory(id);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Hero />
      <Categories selected={selectedCategory} onSelect={handleSelect} />
      <Products selected={selectedCategory} onSelect={handleSelect} />
      <About />
    </>
  );
}