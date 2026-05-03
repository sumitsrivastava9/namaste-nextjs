import Link from "next/link";

export default async function ProductReviews({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  return (
    <main className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-xl font-semibold">Reviews for product {productId}</h1>
      <p className="text-neutral-600 text-sm">
        Example review URLs for this product:
      </p>
      <ul className="list-inside list-disc text-sm">
        <li>
          <Link
            href={`/products/${productId}/reviews/1`}
            className="text-blue-600 underline hover:no-underline"
          >
            Review 1
          </Link>
        </li>
        <li>
          <Link
            href={`/products/${productId}/reviews/2`}
            className="text-blue-600 underline hover:no-underline"
          >
            Review 2
          </Link>
        </li>
      </ul>
      <Link
        href={`/products/${productId}`}
        className="text-neutral-500 text-sm underline hover:text-neutral-800"
      >
        ← Back to product {productId}
      </Link>
    </main>
  );
}
