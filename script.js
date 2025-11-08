// Fetch students and display them in a table on the page
async function fetchAndDisplayStudents() {
    try {
        const response = await fetch('http://localhost:3000/api/v1/students');
        const students = await response.json();

        // Display students in a table
        const studentTable = document.getElementById('student-list').getElementsByTagName('tbody')[0];
        studentTable.innerHTML = ''; // Clear the table

        students.forEach(student => {
            const row = studentTable.insertRow();

            ['name', 'email', 'age', 'dob', 'matric_number', 'gender', 'programs'].forEach(field => {
                const cell = row.insertCell();
                cell.textContent = student[field];
            });

            const actionsCell = row.insertCell();
            const updateButton = document.createElement('button');
            updateButton.textContent = 'Update';
            updateButton.addEventListener('click', () => updateStudent(student.id, student.name));
            
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', () => removeStudent(student.id));

            actionsCell.appendChild(updateButton);
            actionsCell.appendChild(deleteButton);
        });
    } catch (error) {
        console.error('Error fetching students:', error);
    }
}

// Add a new student
async function addStudent() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const dob = document.getElementById('dob').value;
    const matric_number = document.getElementById('matric_number').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const programs = document.getElementById('programs').value;

    // Calculate age based on date of birth
    const today = new Date();
    const birthDate = new Date(dob);
    const age = today.getFullYear() - birthDate.getFullYear();

    try {
        const response = await fetch('http://localhost:3000/api/v1/students', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, age, dob, matric_number, gender, programs }),
        });

        if (response.ok) {
            // If the request is successful, fetch and display updated student list
            fetchAndDisplayStudents();

            // Clear the form after successfully adding a student
            document.getElementById('add-student-form').reset();

        } else {
            console.error('Failed to add student:', response.statusText);
        }
    } catch (error) {
        console.error('Error adding student:', error);
    }
}

function updateStudent(id, name) {
    window.location.href = `edit.html?id=${id}`;
}

// Remove a student
async function removeStudent(id) {
    const confirmDelete = confirm('Are you sure you want to delete this student?');

    if (confirmDelete) {
        try {
            const response = await fetch(`http://localhost:3000/api/v1/students/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                // If the request is successful, fetch and display updated student list
                fetchAndDisplayStudents();
            } else {
                console.error('Failed to remove student:', response.statusText);
            }
        } catch (error) {
            console.error('Error removing student:', error);
        }
    }
}

// Search for a student by ID
async function searchStudent() {
    const searchId = document.getElementById('search-id').value;

    try {
        const response = await fetch(`http://localhost:3000/api/v1/students/${searchId}`);
        const studentDetails = await response.json();

        if (response.ok) {
            // Display the details of the searched student
            const studentTable = document.getElementById('student-list').getElementsByTagName('tbody')[0];
            studentTable.innerHTML = ''; // Clear the table

            studentDetails.forEach(student => {
                const row = studentTable.insertRow();

                ['name', 'email', 'age', 'dob', 'matric_number', 'gender', 'programs'].forEach(field => {
                    const cell = row.insertCell();
                    cell.textContent = student[field];
                });

                const actionsCell = row.insertCell();
                const updateButton = document.createElement('button');
                updateButton.textContent = 'Update';
                updateButton.addEventListener('click', () => updateStudent(student.id, student.name));
                
                const deleteButton = document.createElement('button');
                deleteButton.textContent = 'Delete';
                deleteButton.addEventListener('click', () => removeStudent(student.id));

                actionsCell.appendChild(updateButton);
                actionsCell.appendChild(deleteButton);
            });

        } else {
            console.error('Failed to fetch student details:', response.statusText);
        }
    } catch (error) {
        console.error('Error searching student:', error);
    }
}

// Call fetchAndDisplayStudents when the page loads
window.onload = fetchAndDisplayStudents;