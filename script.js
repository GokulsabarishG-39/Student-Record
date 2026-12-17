const defaultStudents = [
    {
        id: 101,
        name: "Arun",
        email: "arun@gmail.com",
        department: "CSE"
    },
    {
        id: 102,
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "IT"
    },
    {
        id: 103,
        name: "Kumar",
        email: "kumar@gmail.com",
        department: "ECE"
    }
];

// Get students from browser storage
function getStudents() {
    const saved = localStorage.getItem("students");

    if (saved === null) {
        localStorage.setItem(
            "students",
            JSON.stringify(defaultStudents)
        );
        return defaultStudents;
    }

    return JSON.parse(saved);
}

// Display students in table
const table = document.getElementById("studentTable");

if (table) {
    const students = getStudents();

    students.forEach(student => {
        const row = table.insertRow();

        row.insertCell(0).textContent = student.id;
        row.insertCell(1).textContent = student.name;
        row.insertCell(2).textContent = student.email;
        row.insertCell(3).textContent = student.department;
    });
}

// Register new student
const form = document.getElementById("studentForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const students = getStudents();

        const newStudent = {
            id: students.length > 0
                ? Math.max(...students.map(s => s.id)) + 1
                : 101,
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            department: document.getElementById("department").value
        };

        students.push(newStudent);

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        alert("Student Registered Successfully!");

        window.location.href = "students.html";
    });
}
