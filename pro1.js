const students = [
    { name: "Mohit", marks: 85 },
    { name: "Sujan", marks: 32 },
    { name: "Priya", marks: 24 },
    { name: "Monu", marks: 45 },
    { name: "Rehan", marks: 90 }
];
const results = students.map(student => ({
    ...student,
    status: student.marks >= 40 ? "Pass" : "Fail"
}));
console.log("Student Results:");
results.forEach(student => {
    console.log(
        `Name: ${student.name}, Marks: ${student.marks}, Result: ${student.status}`
    );
});
const passedStudents = results.filter(
    student => student.status === "Pass"
);
console.log("\nPassed Students:");
passedStudents.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});
const totalMarks = students.reduce(
    (total, student) => total + student.marks, 0
);
const average = totalMarks / students.length;
console.log("\nAverage Marks:", average);