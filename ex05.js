const watchHistory = [
  { userId: 1, videoId: "A1", duration: 10 },
  { userId: 2, videoId: "B1", duration: 15 },
  { userId: 1, videoId: "A1", duration: 20 },
  { userId: 3, videoId: "C1", duration: 30 },
  { userId: 2, videoId: "B1", duration: 5 },
  { userId: 1, videoId: "A2", duration: 25 },
  { userId: 3, videoId: "C1", duration: 15 },
];
//1 . Tính tổng thời gian xem của từng video
function totalDurationByVideo(history) {
  return history.reduce((result, entry) => {
    if (!result[entry.videoId]) {
      result[entry.videoId] = 0;
    }
    result[entry.videoId] += entry.duration;
    return result;
  }, {});
}

const videoDuration = totalDurationByVideo(watchHistory);
console.log(videoDuration);
//2. Tìm video được xem nhiều nhất (dựa trên tổng thời gian)
function mostWatchedVideo(durationByVideo) {
  return Object.entries(durationByVideo).reduce((max, current) => {
    return current[1] > max[1] ? current : max;
  });
}

const topVideo = mostWatchedVideo(videoDuration);
console.log("Video xem nhiều nhất:", topVideo);
// 3. Nhóm lịch sử xem theo userId
function groupHistoryByUser(history) {
  return history.reduce((result, entry) => {
    const { userId, videoId, duration } = entry;

    if (!result[userId]) {
      result[userId] = {};
    }

    if (!result[userId][videoId]) {
      result[userId][videoId] = 0;
    }

    result[userId][videoId] += duration;

    return result;
  }, {});
}

const userHistory = groupHistoryByUser(watchHistory);
console.log(userHistory);
