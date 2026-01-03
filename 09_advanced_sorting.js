const students = [
  { name: "Alice", grades: [85, 90, 92] },
  { name: "Bob", grades: [70, 75, 80] },
  { name: "Charlie", grades: [95, 98, 100] },
  { name: "David", grades: [60, 65, 70] }
];

function calculateAverage(grades) {
    if (grades.length === 0) return 0;
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return sum / grades.length;
}

function sortStudentsByAverageGrade(studentsArray) {
    return studentsArray.slice().sort((a, b) => {
        const avgA = calculateAverage(a.grades);
        const avgB = calculateAverage(b.grades);
        return avgB - avgA;
    });
}

const sortedStudents = sortStudentsByAverageGrade(students);
console.log(sortedStudents);
