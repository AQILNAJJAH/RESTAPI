const getStudents = "SELECT * FROM students";
const getStudentById = "SELECT * FROM students WHERE id = $1";
const checkEmailExists = "SELECT s FROM students s WHERE s.email = $1";
const addStudent = "INSERT INTO students (name, email, age, dob, matric_number, gender, programs) VALUES ($1, $2, $3, $4, $5, $6, $7)";
const removeStudent = "DELETE FROM students WHERE id = $1";
const updateStudent = `
    UPDATE students
    SET name = $1, email = $2, age = $3, dob = $4, matric_number = $5, gender = $6, programs = $7
    WHERE id = $8
`;

module.exports = {
    getStudents,
    getStudentById,
    checkEmailExists,
    addStudent,
    removeStudent,
    updateStudent,
};