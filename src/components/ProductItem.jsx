import React from "react";

const ProductItem = (props) => {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-[8px] gap-y-[16px] rounded-[12px] border border-gray-200 bg-white p-[14px] transition-shadow duration-200 hover:shadow-md md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_130px_minmax(0,1fr)_40px] md:gap-[16px] md:px-[18px] md:py-[29px]">
      <div className="col-span-2 col-start-1 row-start-1 flex min-w-0 items-center gap-[12px] md:col-auto md:row-auto">
        <img
          src={props.img}
          alt={props.name}
          className="h-[56px] w-[56px] shrink-0 rounded-[8px] object-cover md:h-[64px] md:w-[64px]"
        />
        <div className="min-w-0">
          <h3 className="mb-[5px] break-words text-[16px]">{props.name}</h3>
          <p className="text-[13px] text-gray-400">{props.category}</p>
        </div>
      </div>

      <span className="col-start-1 row-start-2 text-[16px] font-bold before:block before:text-[12px] before:font-normal before:text-gray-400 before:content-['Price'] md:col-auto md:row-auto md:before:hidden">
        ${props.price}
      </span>

      <div className="col-start-2 row-start-2 flex w-fit items-center justify-self-center overflow-hidden rounded-[12px] border border-gray-200 md:col-auto md:row-auto">
        <button
          className="px-[13px] py-[8px] transition duration-200 enabled:cursor-pointer enabled:hover:bg-gray-100 enabled:active:scale-90 enabled:active:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={props.onDecrement}
          disabled={props.quantity === 1}
        >
          -
        </button>
        <span className="min-w-[40px] border-x border-gray-200 px-[8px] py-[8px] text-center text-[14px]">
          {props.quantity}
        </span>
        <button
          onClick={props.onIncrement}
          className="px-[13px] py-[8px] transition duration-200 enabled:cursor-pointer enabled:hover:bg-gray-100 enabled:active:scale-90 enabled:active:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={props.quantity === 10}
        >
          +
        </button>
      </div>

      <span className="col-start-3 row-start-2 justify-self-end text-right text-[16px] font-bold before:block before:text-[12px] before:font-normal before:text-gray-400 before:content-['SubTotal'] md:col-auto md:row-auto md:justify-self-start md:text-left md:before:hidden">
        ${(props.price * props.quantity).toFixed(2)}
      </span>

      <button
        className="group col-start-3 row-start-1 flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center justify-self-end rounded-[10px] text-red-500 transition duration-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-500 active:scale-90 active:bg-red-100 md:col-auto md:row-auto"
        onClick={props.onDelete}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[20px] w-[20px] transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110"
        >
          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
        </svg>
      </button>
    </div>
  );
};

export default ProductItem;