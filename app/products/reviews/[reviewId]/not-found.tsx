"use client";

import { useParams } from "next/navigation";

export default function NotFound() {
  const { reviewId } = useParams<{ reviewId: string }>();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="">Review not found: {reviewId}</h1>
    </div>
  );
}