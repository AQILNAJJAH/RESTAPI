const pool = require("../../db");
const queries = require("./queries");

const getStudents = (req, res) => {
    pool.query(queries.getStudents, (error, results) =>{
        if (error) throw error;
        res.status(200).json(results.rows);
    });
};

const getStudentById = (req, res) => {
    const id = parseInt(req.params.id);
    pool.query(queries.getStudentById, [id], (error, results) => {
        if (error) throw error;
        res.status(200).json(results.rows);
    });
};

const addStudent = (req, res) => {
    const { name, email, age, dob, matric_number, gender, programs } = req.body;

    console.log("Received data from client:", { name, email, age, dob, matric_number, gender, programs });

    pool.query(queries.addStudent, [name, email, age, dob, parseInt(matric_number), gender, programs], (error, results) => {
        if (error) {
            console.error("Error adding student:", error);
            res.status(500).send("Internal Server Error");
        } else {
            res.status(201).send("Student Created Successfully!");
        }
    });
};

const removeStudent = (req, res) =>{
    const id = parseInt (req.params.id);

    pool.query(queries.getStudentById, [id], (error, results) => {
        const noStudentFound = !results.rows.length;
        if(noStudentFound){
        res.send("Student does not exist in the database");    
        }

        pool.query(queries.removeStudent, [id], (error, results) => {
            if (error) throw error;
            res.status(200).send("Student remove successfully.");
        })
    });
};

const updateStudent = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email, dob, matric_number, gender, programs } = req.body;

    // Calculate age based on the new date of birth
    const today = new Date();
    const birthDate = new Date(dob);
    const age = today.getFullYear() - birthDate.getFullYear();

    pool.query(
        queries.updateStudent,
        [name, email, age, dob, matric_number, gender, programs, id],
        (error, results) => {
            if (error) {
                console.error("Error updating student:", error);
                res.status(500).send("Internal Server Error");
            } else {
                res.status(200).send("Student Updated Successfully!");
            }
        }
    );
};


const searchStudentById = (req, res) => {
    const id = parseInt(req.params.id);
    pool.query(queries.getStudentById, [id], (error, results) => {
        if (error) {
            console.error("Error searching student by ID:", error);
            res.status(500).send("Internal Server Error");
        } else {
            res.status(200).json(results.rows);
        }
    });
};

module.exports = {
    getStudents,
    getStudentById,
    addStudent,
    removeStudent,
    updateStudent,
    searchStudentById,
};