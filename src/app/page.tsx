import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section className="h-screen flex items-center justify-center">
        <h1 className="text-6xl font-bold text-center">
          Designed For Creatives
        </h1>
      </section>

      <section className="grid grid-cols-3 gap-6 p-10">
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </section>
    </main>
  );
}