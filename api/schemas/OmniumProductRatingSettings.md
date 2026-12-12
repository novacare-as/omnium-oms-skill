# OmniumProductRatingSettings

Settings for product ratings.

**Fields:**

- `ratingNeedsVerificationThreshold`: integer (int32), nullable — Ratings with this score or lower are marked for attention and left out of the average and the count while they are marked. A notification to check the rating is sent. Empty means ratings are not checked.
- `verifyRatingNotificationDelayInMinutes`: integer (int32), nullable — How long after a low rating the notification is sent. Empty means 5 minutes.
- `marketSpecificRatings`: boolean, nullable — The average rating and the count are calculated per market. When off, they are calculated across all language versions of the product.
