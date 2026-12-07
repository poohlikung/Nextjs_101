"use client";
import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  return <div className="rounded-lg border p-4">
    <p className="text-xl">จำนวน: {count}</p>
    <button className="mt-4 rounded bg-black px-4 py-2 text-white" onClick={
        ()=>setCount(count+1)
    }>เพิ่มจำนวน</button>
  </div>;
};

export default Counter;
