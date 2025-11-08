const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors({
    origin: '*',
    optionsSuccessStatus: 200,
}));


app.get("/", (req, res) => {
    res.send("Hello World!");
});

const studentRoutes= require('./src/student/routes'); //imports and uses routes
app.use("/api/v1/students", studentRoutes); //all routes define in studenrs/routes.js prfx with api

app.listen(port, () => console.log(`app listening on port ${port}`));