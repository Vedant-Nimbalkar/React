import React, { useState } from "react";

const AddStudent = ({ students, setStudents }) => {

  const [form, setForm] = useState({
    
    id: "",
    name: "",
    email: "",
    course: "",
    city: "",
  });

  function handleChange(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  }

  function handleSubmit(e) {
    e.preventDefault();

    setStudents([...students, form]);

    setForm({
      id: "",
      name: "",
      email: "",
      course: "",
      city: "",
    });
  }

  return (
    <div>

      <h1>Add Student</h1>

      <form onSubmit={handleSubmit}>
        
        <input
          type="text"
          name="id"
          placeholder="Enter Id"
          value={form.id}
          onChange={handleChange}
        />
        <br /><br />
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={form.course}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={form.city}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Student
        </button>

      </form>

    </div>
  );
};

export default AddStudent;