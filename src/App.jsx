import React, { useState } from "react";
import Products from "./components/data/products";
import ProductItem from "./components/ProductItem";
import TotalPrice from "./components/TotalPrice";

const App = () => {
  const [data, setData] = useState(Products);
  const deleteProduct = (id) => {
    setData((prev) => prev.filter((el) => el.id !== id));
  };

  const incrementBtn = (id) => {
    setData((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, quantity: Math.min(el.quantity + 1, 10) } : el,
      ),
    );
  };

  const decrementBtn = (id) => {
    setData((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, quantity: Math.max(1, el.quantity - 1) } : el,
      ),
    );
  };

  const totalQuantity = data.reduce((total, el) => total + el.quantity, 0);

  const totalPrice = data.reduce(
    (total, el) => total + el.quantity * el.price,
    0,
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1200px] px-[16px] py-[24px] md:px-[24px] md:py-[40px]">
        <header className="mb-[24px] md:mb-[32px]">
          <h1 className="mb-[8px] text-[24px] font-bold md:text-[30px]">
            Shopping Cart
          </h1>
          <p className="text-[14px] text-gray-400">
            React practice · useState and state updatesReact practice · useState
            and state updates
          </p>
        </header>

        <div className="flex flex-col gap-[12px]">
          <div className="hidden border border-transparent px-[18px] text-[13px] text-gray-400 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_130px_minmax(0,1fr)_40px] md:gap-[16px]">
            <span>Info</span>
            <span>Price</span>
            <span className="text-center">Quantity</span>
            <span>SubTotal</span>
          </div>
          {data.length === 0 ? (
            <p className="rounded-[12px] border border-dashed border-gray-300 bg-white px-[18px] py-[48px] text-center text-[16px] text-gray-400">
              Your cart is empty
            </p>
          ) : (
            <>
              {data.map((el) => (
                <ProductItem
                  key={el.id}
                  img={el.image}
                  name={el.name}
                  category={el.category}
                  price={el.price}
                  quantity={el.quantity}
                  onDelete={() => deleteProduct(el.id)}
                  onIncrement={() => incrementBtn(el.id)}
                  onDecrement={() => decrementBtn(el.id)}
                />
              ))}
              <TotalPrice
                quantity={totalQuantity}
                totalPrice={totalPrice.toFixed(2)}
              />
            </>
          )}
        </div>

        <footer className="mt-[24px] text-center text-[14px] text-gray-400">
          Practice: update quantities, remove products, and calculate the total
          using React state.
        </footer>
      </div>
    </div>
  );
};

export default App;
