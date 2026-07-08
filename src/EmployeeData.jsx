import React, { useState } from 'react';
import './App.css'

const EmployeeData = () => {
    const [employees, setEmployees] = useState([]);

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    role: "",
    grossSalary: "",
    pf: "",
    insurance: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const inHandSalary =
      Number(employee.grossSalary) -
      Number(employee.pf) -
      Number(employee.insurance);

    const newEmployee = {
      ...employee,
      inHandSalary,
    };

    setEmployees([...employees, newEmployee]);

    setEmployee({
      id: "",
      name: "",
      role: "",
      grossSalary: "",
      pf: "",
      insurance: "",
    });
  };

  const deleteEmployee = (id) => {
    const updated = employees.filter((emp) => emp.id !== id);
    setEmployees(updated);
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="id"
          placeholder="Employee ID"
          value={employee.id}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="role"
          placeholder="Employee Role"
          value={employee.role}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="grossSalary"
          placeholder="Gross Salary"
          value={employee.grossSalary}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="pf"
          placeholder="PF"
          value={employee.pf}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="insurance"
          placeholder="Insurance"
          value={employee.insurance}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Employee</button>

      </form>

      <h2>Employee Details</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Gross Salary</th>
            <th>PF</th>
            <th>Insurance</th>
            <th>In-Hand Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.grossSalary}</td>
              <td>{emp.pf}</td>
              <td>{emp.insurance}</td>
              <td>{emp.inHandSalary}</td>
              <td>
                <button onClick={() => deleteEmployee(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default EmployeeData;