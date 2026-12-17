import { Outlet } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import CartDrawer from "../../Components/CartDrawer/CartDrawer";
import CheckoutModal from "../../Components/CheckoutModal/CheckoutModal";
import OrderSuccess from "../../Components/OrderSuccess/OrderSuccess";
import AuthModal from "../../Components/AuthModal/AuthModal";
import WelcomeModal from "../../Components/WelcomeModal/WelcomeModal";

export default function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#090a12]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      <CartDrawer />
      <CheckoutModal />
      <OrderSuccess />
      <AuthModal />
      <WelcomeModal />
    </div>
  );
}