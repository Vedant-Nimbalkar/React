import React, { useState } from "react";
import students from "./StudentsData";

function Students() {

  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("");
  const [city, setCity] = useState("");

  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(search.toLowerCase()) &&
      (course === "" || student.course === course) &&
      (city === "" || student.city === city)
    );
  });

  return (
    <div className="container-fluid py-4">

      <div className="row">

        {/* LEFT FILTER SECTION */}
        <div className="col-md-2 bg-white p-3 shadow-sm">

          <h5 className="mb-3">Filters</h5>

          <input
            type="text"
            placeholder="Search by name"
            className="form-control mb-3"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select mb-3"
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">All Courses</option>
            <option>BCA</option>
            <option>BBA</option>
            <option>MBA</option>
            <option>MCA</option>
          </select>

          <select
            className="form-select"
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">All Cities</option>
            <option>Pune</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Hyderabad</option>
          </select>

        </div>

        {/* RIGHT CARD SECTION */}
        <div className="col-md-10">

          <div className="row g-4">

            {filteredStudents.map((student) => (

              <div className="col-md-3" key={student.id}>

                <div className="card amazon-card h-100 border-0 shadow-sm">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    className="card-img-top p-3"
                    alt="student"
                    style={{
                      height: "220px",
                      objectFit: "contain"
                    }}
                  />

                  <div className="card-body">

                    <h5 className="card-title fw-bold">
                      {student.name}
                    </h5>

                    <p className="small text-muted">
                      {student.course}
                    </p>

                    <p>City: {student.city}</p>

                    <p>Gender: {student.gender}</p>

                    <h5 className="text-success">
                      {student.marks} Marks
                    </h5>

                    <p className="text-primary small">
                      {student.email}
                    </p>

                    <button className="btn btn-warning w-100 rounded-pill">
                      View Details
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Students;