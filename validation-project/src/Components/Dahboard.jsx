import React from 'react'
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

    const navigate = useNavigate()

    function handlelogout() {

        alert("logout successfully")

        localStorage.removeItem("isLogin")

        navigate("/login")
    }

    return (

        <div style={{ textAlign: "center" }}>

            <h1>Welcome to Dashboard</h1>

            <button onClick={handlelogout}>
                Logout
            </button>

        </div>
    )
}

export default Dashboard