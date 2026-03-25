import { useEffect, useState } from "react";
import Header from "../components/landing/Header";
import Footer from "../components/landing/Footer";
import CartDetails from "../components/cart/CartDetails";

export default function Cart() {
  return (
    <>
      <Header />
      <CartDetails />
      <Footer />
    </>
  );
}
