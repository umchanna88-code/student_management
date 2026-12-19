let students = [];
let editIndex = -1;
const studentForm = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const studentName = document.getElementById("studentName");
const studentAge = document.getElementById("studentAge");
const studentGender = document.getElementById("studentGender");
const studentTable = document.getElementById("studentTable");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
function displayStudents() {
    studentTable.innerHTML = "";
    students.forEach((student, index) => {
        let row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.gender}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editStudent(${index})">
                        Edit
                    </button>
                    <button class="delete-btn"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
        studentTable.innerHTML += row;
    });
    document.getElementById("totalStudents").textContent =
        "Total Students: " + students.length;
}
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const student = {
        id: studentId.value.trim(),
        name: studentName.value.trim(),
        age: Number(studentAge.value),
        gender: studentGender.value
    };
    if (editIndex === -1) {
        const duplicate = students.some(
            s => String(s.id) === student.id
        );
        if (duplicate) {
            alert("Student ID already exists!");
            return;
        }
        students.push(student);
        alert("Student Added Successfully!");
    } else {
        const duplicate = students.some(
            (s, i) => i !== editIndex &&
            String(s.id) === student.id
        );
        if (duplicate) {
            alert("Student ID already exists!");
            return;
        }
        students[editIndex] = student;
        alert("Student Updated Successfully!");
        editIndex = -1;
    }
    studentForm.reset();
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
    displayStudents();
});
function editStudent(index) {
    const student = students[index];
    studentId.value = student.id;
    studentName.value = student.name;
    studentAge.value = student.age;
    studentGender.value = student.gender;
    editIndex = index;
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;
}
function deleteStudent(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );
    if (confirmDelete) {
        students.splice(index, 1);
        if (editIndex === index) {
            resetForm();
        } else if (editIndex > index) {
            editIndex--;
        }
        displayStudents();
        alert("Student Deleted Successfully!");
    }
}
function resetForm() {
    studentForm.reset();
    editIndex = -1;
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}
cancelBtn.addEventListener("click", resetForm);
displayStudents();
