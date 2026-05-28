import React from "react";

const ShowStudents = ({ students }) => {

  return (
    <div>

      <h1>Student Records</h1>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
        
            <th>Sr No</th>
            <th>S.Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>City</th>
          </tr>

        </thead>

        <tbody>

          {
            students.map((student, index) => {
              return (
                <tr key={index}>

                  <td>{index + 1}</td>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.city}</td>

                </tr>
              );
            })
          }

        </tbody>

      </table>

    </div>
  );
};

export default ShowStudents;