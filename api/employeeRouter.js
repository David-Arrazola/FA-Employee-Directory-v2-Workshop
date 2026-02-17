import express from "express";
import employees from "#db/employees";
import { addEmployee } from "#db/employeeFunctions";

const employeeRouter = express.Router();

export default employeeRouter;

employeeRouter.get("/", (req, res) => {
  res.status(200).send(employees);
});

employeeRouter.post("/", (req, res) => {
  if (!req.body) {
    res.status(400).send("Body not was not correctly provided");
  }
  const { name } = req.body;

  if (!name) {
    res.status(400).send("Name was not correctly provided");
  }
  const newWorker = addEmployee(name);
  res.status(201).send(newWorker);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
employeeRouter.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

employeeRouter.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});
