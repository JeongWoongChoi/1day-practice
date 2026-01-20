'use client'

import Link from "next/link";

export default function Dashboard() {


  const dashboardDataList = [
    {
      id: 1,
      title: 'Test1',
    },
    {
      id: 2,
      title: 'Test2',
    },
    {
      id: 3,
      title: 'Test3',
    },
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        {dashboardDataList.map((item) => (
          <li key={item.id} style={{ marginBottom: '10px' }}>
            <Link href={`/pages/dashboard/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}