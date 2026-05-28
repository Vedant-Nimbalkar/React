import React,{ useState } from 'react'
import { Routes, Route } from "react-router-dom";

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddStudent from "./Component/AddStudent";
import ShowStudents from "./Component/ShowStudents";
import Navbar from "./Component/Navbar";
function App() {

  const [students, setStudents] = useState([]);

  return (
    <>
     <p style={{ fontWeight: "bold" }}>
        Welcome to the Student Management System
      </p>
      <Navbar />
  
      <Routes>

        <Route
          path="/add-student"
          element={
            <AddStudent
              students={students}
              setStudents={setStudents}
            />
          }
        />

        <Route
          path="/show-students"
          element={
            <ShowStudents students={students} />
          }
        />

      </Routes>

    </>
  );
}
export default App
