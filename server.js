const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Temporary student data
let employee = [
    { id: 1, name: "Amit"},
    { id: 2, name: "Rahul"},
    { id: 3, name: "Priya"}
];


app.get('/employee', (req, res) => {
    res.json(employee);
});


app.post('/employee', (req, res) => {

    const newemployee = {
        id: employee.length + 1,
        name: req.body.name,
    };

    employee.push(newemployee);

    res.status(201).json({
        message: "employee added successfully",
        employee: newemployee
    });
});


app.put('/employee/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const employee = employee.find(s => s.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "employee not found"
        });
    }

    employee.name = req.body.name;
    employee.course = req.body.course;

    res.json({
        message: "employee updated successfully",
        employee: employee
    });
});


app.delete('/employee/:id', (req, res) => {

    const id = parseInt(req.params.id);

    employee = employee.filter(s => s.id !== id);

    res.json({
        message: "employee deleted successfully",
        employee: employee
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});