import { useState } from "react";

const Dashboard = () => {
  const [active, setActive] = useState<"cart" | "wishlist">("cart")

  const handleActive = (activeState: "cart" | "wishlist") => {
    setActive(activeState);
    console.log(active);
  }
  return (
    <div>
      <button
        onClick={() => handleActive("cart")}
        className={`px-16 py-3 rounded-4xl cursor-pointer ${active ? "bg-white text-[#9538E2]" : "bg-[#9538E2] text-white border border-white"}`}
      >cart</button>
      <button
        onClick={() => handleActive("wishlist")}
        className={`px-16 py-3 rounded-4xl cursor-pointer ${active ? "bg-white text-[#9538E2]" : "bg-[#9538E2] text-white border border-white"}`}
      >wishlist</button>
      
    </div>
  );
};

export default Dashboard;

// why "cart" | "wishlist" is better than boolean? I dont know