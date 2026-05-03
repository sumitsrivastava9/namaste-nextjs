import Link from "next/link";

export default async function ProductReviewDetail({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;

  return (
    <main className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-xl font-semibold">
        Product {productId} — review {reviewId}
      </h1>
      <Link
        href={`/products/${productId}/reviews`}
        className="text-blue-600 text-sm underline hover:no-underline"
      >
        ← All reviews for product {productId}
      </Link>
    </main>
  );
}
