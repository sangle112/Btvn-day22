const students = [
  { id: 1, name: "An", scores: { math: 8, english: 7, science: 9 } },
  { id: 2, name: "Bình", scores: { math: 6, english: 8, science: 7 } },
  { id: 3, name: "Châu", scores: { math: 9, english: 6, science: 8 } },
];

//1. Tính điểm trung bình của từng học viên.
function calcAverage(student) {
  const { math, english, science } = student.scores;
  return (math + english + science) / 3;
}
//2. Tìm học viên có điểm trung bình cao nhất.
function findTopStudent(students) {
  return students.reduce((top, current) => {
    return current.average > top.average ? current : top;
  });
}
const studentsWithAvg = students.map((student) => ({
  ...student,
  average: calcAverage(student),
}));

const topStudent = findTopStudent(studentsWithAvg);
console.log("Top student:", topStudent);
console.log(studentsWithAvg);
//3. Sắp xếp danh sách học viên theo điểm trung bình giảm dần.
const sortedStudents = [...studentsWithAvg].sort(
  (a, b) => b.average - a.average
);
console.log(sortedStudents);
