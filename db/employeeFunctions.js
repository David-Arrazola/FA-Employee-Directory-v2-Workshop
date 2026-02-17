import employees from "./employees";

export function addEmployee(name) {
  const LAST_INDEX = employees.length - 1;
  const newId = employees[LAST_INDEX].id + 1;
  const newEmployee = {
    id: newId,
    name: name,
  };
  employees.push(newEmployee);
  return newEmployee;
}
