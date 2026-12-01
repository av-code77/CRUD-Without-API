import React from "react";

const TotalPrice = (props) => {
  return (
    <div className="mt-[16px] flex items-center justify-between gap-[16px] rounded-[12px] border border-gray-200 bg-white p-[14px] md:px-[18px] md:py-[29px]">
      <div>
        <p className="mb-[5px] text-[14px] text-gray-400">Total Items: {props.quantity}</p>
        <h2 className="text-[17px] font-medium">Total</h2>
      </div>

      <h2 className="min-w-0 break-all text-right text-[22px] font-bold md:text-[26px]">
        ${props.totalPrice}
      </h2>
    </div>
  );
};

export default TotalPrice;