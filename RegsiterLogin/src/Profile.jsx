import React, { useEffect, useState} from 'react'

import { useNavigate } from 'react-router-dom'

import API from './api'

const Profile = () => {

    const navigate =
        useNavigate()

    const [user, setUser] =
        useState({})

    useEffect(() => {

        fetchProfile()

    }, [])

    async function fetchProfile() {

        try {

            const token =
                localStorage.getItem(
                    "token"
                )

            const loggedUser =
                JSON.parse(

                    localStorage.getItem(
                        "loggedInUser"
                    )
                )

         const response = await API.get(
    `/api/profile/${loggedUser.username}`,
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
)

            setUser(response.data)

        }

        catch (error) {

            console.log(error)

            alert("Profile Error")
        }
    }

    function handleLogout() {

        localStorage.removeItem(
            "token"
        )

        localStorage.removeItem(
            "loggedInUser"
        )

        alert(
            "Logout Successfully"
        )

        navigate('/login')
    }

    return (

        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div
                className="card shadow p-5 rounded-4 text-center w-100"
                style={{ maxWidth: "500px" }}
            >

                <h1 className="text-primary mb-4">

                    Welcome User 👋

                </h1>

                <div className="mb-3">

                    <h5>
                        Username
                    </h5>

                    <p className="text-muted">

                        {user.username}

                    </p>

                </div>

                <div className="mb-4">

                    <h5>
                        Email
                    </h5>

                    <p className="text-muted">

                        {user.email}

                    </p>

                </div>

                <button
                    className="btn btn-danger w-100"
                    onClick={handleLogout}
                >

                    Logout

                </button>

            </div>

        </div>
    )
}

export default Profile