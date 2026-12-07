/** Only manually approved, confirmed customer feedback belongs in this list. */
export interface ApprovedReview { name: string; rating: number; title?: string; review: string; }
export const approvedReviews: ApprovedReview[] = [];
