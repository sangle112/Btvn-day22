const employees = [
  { id: 1, name: "An", projects: ["P1", "P2"] },
  { id: 2, name: "Binh", projects: ["P2", "P3"] },
  { id: 3, name: "Châu", projects: ["P1", "P3", "P4"] },
  { id: 4, name: "Dũng", projects: ["P4"] },
];
// 1.  Nhóm nhân viên theo dự án
function groupEmployeesByProject(employees) {
  const result = {};

  employees.forEach((emp) => {
    emp.projects.forEach((project) => {
      if (!result[project]) {
        result[project] = [];
      }
      result[project].push(emp.name);
    });
  });

  return result;
}

console.log("Nhóm theo dự án:", groupEmployeesByProject(employees));

// 2. Tìm dự án có nhiều nhân viên tham gia nhất
function findMostJoinedProject(employees) {
  const grouped = groupEmployeesByProject(employees);

  let maxProject = null;
  let maxCount = 0;

  for (let project in grouped) {
    const count = grouped[project].length;
    if (count > maxCount) {
      maxCount = count;
      maxProject = project;
    }
  }

  return { project: maxProject, total: maxCount };
}
console.log("Dự án nhiều người nhất:", findMostJoinedProject(employees));
