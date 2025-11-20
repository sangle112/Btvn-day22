const reviews = [
  { productId: "P1", userId: "U1", rating: 5 },
  { productId: "P2", userId: "U2", rating: 4 },
  { productId: "P1", userId: "U3", rating: 3 },
  { productId: "P3", userId: "U1", rating: 4 },
  { productId: "P2", userId: "U3", rating: 2 },
  { productId: "P1", userId: "U2", rating: 4 },
];

// 1. Tính điểm trung bình cho mỗi sản phẩm
function calcAverageRatings(reviews) {
  const productRatings = {};
  reviews.forEach(({ productId, rating }) => {
    if (!productRatings[productId]) {
      productRatings[productId] = { totalRating: 0, count: 0 };
    }
    productRatings[productId].totalRating += rating;
    productRatings[productId].count += 1;
  });
  const averageRatings = {};
  for (const productId in productRatings) {
    const { totalRating, count } = productRatings[productId];
    averageRatings[productId] = totalRating / count;
  }
  return averageRatings;
}

const averageRatings = calcAverageRatings(reviews);
console.log(averageRatings);

// 2. Tìm người dùng đã đánh giá nhiều sản phẩm nhất
function findTopReviewer(reviews) {
  const userReviewCounts = {};
  reviews.forEach(({ userId }) => {
    if (!userReviewCounts[userId]) {
      userReviewCounts[userId] = 0;
    }
    userReviewCounts[userId] += 1;
  });
  let topReviewer = null;
  let maxReviews = 0;
  for (const userId in userReviewCounts) {
    if (userReviewCounts[userId] > maxReviews) {
      maxReviews = userReviewCounts[userId];
      topReviewer = userId;
    }
  }
  return topReviewer;
}
const topReviewer = findTopReviewer(reviews);
console.log(topReviewer);

// 3. Nhóm danh sách đánh giá theo productId
function groupReviewsByProduct(reviews) {
  const result = {};

  reviews.forEach((r) => {
    if (!result[r.productId]) {
      result[r.productId] = [];
    }
    result[r.productId].push({ userId: r.userId, rating: r.rating });
  });

  return result;
}

console.log("Nhóm theo sản phẩm:", groupReviewsByProduct(reviews));
