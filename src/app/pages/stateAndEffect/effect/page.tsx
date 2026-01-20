'use client'

import { useEffect, useState } from "react";

export default function EffectPage() {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [viewText, setViewText] = useState('');
  const [click, setClick] = useState(false);

  // Mount
  useEffect(() => {
    setTitle('Effect Control');
  }, []);

  // Update
  useEffect(() => {
    if (click) {
      setViewText(text);
      setClick(false);
    }
  }, [click, text]);

  return (
    <div>
      <h1>{title}</h1>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => setClick(!click)}>Click</button>
      <br />
      <br />
      <p>{viewText}</p>
    </div>
  )
}