"use client";
import { use, useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </>
  );
}
