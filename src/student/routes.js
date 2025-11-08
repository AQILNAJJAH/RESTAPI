const { Router } = require("express");
const controller = require("./controller");
const router = Router();

router.get("/", controller.getStudents);
router.post("/", addStudentWithAge, controller.addStudent);
router.get("/:id", controller.getStudentById);
router.put("/:id", controller.updateStudent);
router.delete("/:id", controller.removeStudent);
router.get("/search/:id", controller.searchStudentById);

// Middleware to calculate age based on date of birth before adding a student
function addStudentWithAge(req, res, next) {
    const dob = req.body.dob;
    const today = new Date();
    const birthDate = new Date(dob);
    const age = today.getFullYear() - birthDate.getFullYear();

    // Add the calculated age to the request body
    req.body.age = age;

    next();
}

module.exports = router;