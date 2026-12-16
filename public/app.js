// Find HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const refreshButton = document.getElementById("refreshButton");
const logoutButton = document.getElementById("logoutButton");
const API_URL = "http://localhost:3000/api/students";
const AUTH_API_URL = "http://localhost:3000/api";
// Function to display students
async function loadStudents() {

    try {

        const response = await fetch(API_URL);

        const students = await response.json();

        studentList.innerHTML = "";

        students.forEach(function (student) {

            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = student.id;

            const nameCell = document.createElement("td");
            nameCell.textContent = student.name;

            const courseCell = document.createElement("td");
            courseCell.textContent = student.course;

            const emailCell = document.createElement("td");
            emailCell.textContent = student.email;

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.dataset.action = "edit";
            editButton.dataset.id = student.id;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = student.id;

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(idCell);
            row.appendChild(nameCell);
            row.appendChild(courseCell);
            row.appendChild(emailCell);
            row.appendChild(actionCell);

            studentList.appendChild(row);

        });

    } catch (error) {

        alert("Unable to load students");

        console.log(error);

    }

}

// POST - Add student
studentForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        course: document.getElementById("course").value,
        email: document.getElementById("email").value
    };

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert(result.message);

        studentForm.reset();

        loadStudents();

    } catch (error) {

        alert(error.message);

    }

});

// Edit and Delete button functionality
studentList.addEventListener("click", async function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    const action = button.dataset.action;

    // DELETE
    if (action === "delete") {

        const confirmDelete = confirm("Do you want to delete this student?");

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert(result.message);

            loadStudents();

        } catch (error) {

            alert(error.message);

        }

    }

    // EDIT / UPDATE
    if (action === "edit") {

        try {

            const response = await fetch(`${API_URL}/${id}`);

            if (!response.ok) {
                throw new Error("Student not found");
            }

            const oldStudent = await response.json();

            const newName = prompt("Enter student name:", oldStudent.name);
            if (newName === null) return;

            const newCourse = prompt("Enter course:", oldStudent.course);

            if (newCourse === null) return;

            const newEmail = prompt("Enter email:", oldStudent.email);

            if (newEmail === null) return;

            const updateResponse = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: newName,
                    course: newCourse,
                    email: newEmail
                })

            });

            const result = await updateResponse.json();

            if (!updateResponse.ok) {
                throw new Error(result.message);
            }

            alert(result.message);

            loadStudents();

        } catch (error) {

            alert(error.message);

        }

    }

});

// Refresh button
refreshButton.addEventListener("click", loadStudents);

// Logout button
if (logoutButton) {
    logoutButton.addEventListener("click", async function () {
        try {
            const response = await fetch(`${AUTH_API_URL}/logout`, {
                method: "POST",
                credentials: "include"
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || "Unable to log out");
            }

            alert(result.message || "Logged out successfully!");
            window.location.href = "auth.html";
        } catch (error) {
            alert(error.message || "Unable to log out");
        }
    });
}

// Load students when webpage opens
loadStudents();