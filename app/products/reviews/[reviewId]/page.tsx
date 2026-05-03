export default async function ProductReview({
  params,
}: {
  params: Promise<{ reviewId: string }>;
}) {
  const { reviewId } = await params;

  return (
    <h1 className="flex justify-center items-center">
      Reviews: {reviewId}
    </h1>
  );
}
