import { z } from 'zod';

export const reviewSchema = z.object({
  averageRating: z.number(),
  totalCount: z.number(),
  reviews: z.array(
    z.object({
      id: z.number(),
      user: z.object({
        profileImageUrl: z.string(),
        nickname: z.string(),
        id: z.number(),
      }),
      activityId: z.number(),
      rating: z.number(),
      content: z.string(),
      createdAt: z.number(),
      updatedAt: z.number(),
    }),
  ),
});
