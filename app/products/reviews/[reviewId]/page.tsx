
import { notFound } from "next/navigation";
export default async function ProductReview({
  params,
}: {
  params: Promise<{ reviewId: string }>;
}) {
  const { reviewId } = await params;
  const reviewNum = Number.parseInt(reviewId, 10);
  if (Number.isNaN(reviewNum) || reviewNum > 1000) {
    notFound();
  }

  return (
    <h1 className="flex justify-center items-center">
      Reviews: {reviewId}
    </h1>
  );
}
