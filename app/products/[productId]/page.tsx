import Link from "next/link";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  console.log("Product ID:", productId);

  return (
    <main className="flex flex-col items-center justify-center gap-4 p-6">
      <h1 className="flex justify-center items-center">Product: {productId}</h1>
      <Link
        href={`/products/${productId}/reviews`}
        className="text-blue-600 text-sm underline hover:no-underline"
      >
        View reviews
      </Link>
    </main>
  );
}