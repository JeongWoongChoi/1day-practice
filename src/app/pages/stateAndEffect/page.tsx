'use client'

import Link from "next/link";
import { useState } from "react";

export default function StateAndEvent() {


  const statePageList = [
    {
      id: 1,
      title: 'State',
      path: '/pages/stateAndEffect/state',
    },
    {
      id: 2,
      title: 'Effect',
      path: '/pages/stateAndEffect/effect',
    },
  ];
  return (
    <div>
      <h1>State and Effect</h1>
      <ul>
        {statePageList.map((item) => (
          <li key={item.id} style={{ marginBottom: '10px' }}>
            <Link href={item.path}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}