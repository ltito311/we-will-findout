import { CartProvider } from "./lib/cart";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Shakes from "./components/Shakes";
import FoodMenu from "./components/FoodMenu";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

export default function App() {
  return (
    <CartProvider>
      <Nav />
      <main>
        <Hero />
        <Shakes />
        <FoodMenu />
        <Visit />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
