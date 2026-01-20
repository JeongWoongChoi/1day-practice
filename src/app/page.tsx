'use client'

import { useEffect } from "react";
import Dashboard from "./pages/dashboard/page";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  // useEffect(() => {
  //   router.push('/pages/dashboard');
  // }, []);

  const pageList = [
    {
      id: 1,
      title: 'Dashboard',
      path: '/pages/dashboard',
    },
    {
      id: 2,
      title: 'State and Effect',
      path: '/pages/stateAndEffect',
    },
  ];

  return (
    <div>
      <h1>Select Page</h1>
      <ul>
        {pageList.map((item) => (
          <li key={item.id} style={{ marginBottom: '10px' }}>
            <Link href={item.path}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
