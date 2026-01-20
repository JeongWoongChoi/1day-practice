'use client'

import { useState } from "react";

export default function StatePage() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>State Control</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>
        Count: {count}
      </p>
    </div>
  )
}