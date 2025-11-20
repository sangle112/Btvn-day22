const employees = [
  { id: 1, name: "Mai", department: "IT", salary: 1200 },
  { id: 2, name: "Nam", department: "HR", salary: 800 },
  { id: 3, name: "Hà", department: "IT", salary: 1500 },
  { id: 4, name: "Linh", department: "Marketing", salary: 900 },
  { id: 5, name: "Phúc", department: "IT", salary: 1100 },
];
// 1. Tính tổng lương của từng phòng ban
function totalSalaryByDepartment(employees) {
  return employees.reduce((result, emp) => {
    if (!result[emp.department]) {
      result[emp.department] = 0;
    }
    result[emp.department] += emp.salary;
    return result;
  }, {});
}

const salarySummary = totalSalaryByDepartment(employees);
console.log(salarySummary);
//2 . Tìm nhân viên có mức lương cao nhất trong mỗi phòng ban
function topEmployeeByDepartment(employees) {
  return employees.reduce((result, emp) => {
    const dept = emp.department;
    if (!result[dept] || emp.salary > result[dept].salary) {
      result[dept] = emp;
    }
    return result;
  }, {});
}

const topEmployees = topEmployeeByDepartment(employees);
console.log(topEmployees);
// 3. Chuyển đổi dữ liệu về dạng object, trong đó key là tên phòng ban, value là mảng nhân viên trong phòng ban đó.
const groupByDeparment = employees.reduce((acc, cur) => {
  acc[cur.department] = acc[cur.department] || [];
  acc[cur.department].push(cur);
  return acc;
}, {});
console.log(
  "Object có key là tên phòng ban, value là mảng nhân viên trong phòng ban:",
  groupByDeparment
);
