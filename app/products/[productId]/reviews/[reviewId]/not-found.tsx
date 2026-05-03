"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function NotFound() {
  const { productId, reviewId } = useParams<{
    productId: string;
    reviewId: string;
  }>();

  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-4 bg-zinc-50 p-6 font-sans dark:bg-black">
      <h1 className="text-xl font-semibold">Review not found</h1>
      <p className="text-neutral-600 text-sm">
        Product {productId}, review {reviewId}
      </p>
      <Link
        href={`/products/${productId}/reviews`}
        className="text-blue-600 text-sm underline hover:no-underline"
      >
        ← All reviews for this product
      </Link>
    </div>
  );
}
