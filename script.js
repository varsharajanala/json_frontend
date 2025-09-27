// Replace this with your Render live API URL after deployment
const API_URL = "https://json-server-deploy-2-t36g.onrender.com/students";

const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#studentTable tbody");
const submitBtn = document.getElementById("submitBtn");
let editId = null; // track editing state

// Fetch and Render Students
async function fetchStudents() {
  const res = await fetch(API_URL);
  const students = await res.json();
  renderTable(students);
}

// Render Table
function renderTable(students) {
  tableBody.innerHTML = "";
  students.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.mobile}</td>
      <td>${student.course}</td>
      <td>
        <button class="action edit-btn" onclick="editStudent(${student.id})">Edit</button>
        <button class="action delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Handle Submit (Add or Update)
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const studentData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    mobile: document.getElementById("mobile").value,
    course: document.getElementById("course").value,
  };

  if (editId) {
    // Update student (PUT)
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData),
    });
    editId = null;
    submitBtn.textContent = "Submit";
    fetchStudents(); // reload table after update
  } else {
    // Add student (POST)
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData),
    });
    const newStudent = await res.json();

    // Append new student immediately to table
    const row = document.createElement("tr");
    const currentCount = tableBody.querySelectorAll("tr").length;
    row.innerHTML = `
      <td>${currentCount + 1}</td>
      <td>${newStudent.name}</td>
      <td>${newStudent.email}</td>
      <td>${newStudent.mobile}</td>
      <td>${newStudent.course}</td>
      <td>
        <button class="action edit-btn" onclick="editStudent(${newStudent.id})">Edit</button>
        <button class="action delete-btn" onclick="deleteStudent(${newStudent.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  }

  form.reset();
});

// Delete Student
async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchStudents();
}

// Edit Student
async function editStudent(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const student = await res.json();

  document.getElementById("name").value = student.name;
  document.getElementById("email").value = student.email;
  document.getElementById("mobile").value = student.mobile;
  document.getElementById("course").value = student.course;

  editId = id;
  submitBtn.textContent = "Update";
}

// Initial load
fetchStudents();
