'use client'

import { useRouter } from "next/navigation";

export default function DashboardDetail({ params }: { params: { id: string } }) {
  const router = useRouter();

  return (
    <div>
      <h1>Dashboard Detail - {params.id}</h1>
      <button onClick={() => {
        router.push('/pages/dashboard');
      }}>Back</button>
    </div>
  )
}