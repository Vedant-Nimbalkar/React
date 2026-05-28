import React, {
    useState
} from 'react'

import API from './api'

import {
    Link,
    useNavigate
} from 'react-router-dom'

const Login = () => {

    let navigate =
        useNavigate()

    const [lformdata, setLformdata] =
        useState({

            username: "",
            password: ""
        })

    function handleChange(e) {

        setLformdata({

            ...lformdata,

            [e.target.name]:
                e.target.value
        })
    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response =
                await API.post(

                    '/api/login',

                    lformdata
                )

            console.log(response.data)

            if (response.data.token) {

                alert(
                    "Login Successfully..."
                )

                localStorage.setItem(

                    "token",

                    response.data.token
                )

                localStorage.setItem(

                    "loggedInUser",

                    JSON.stringify(
                        response.data.user
                    )
                )

                navigate('/profile')

                setLformdata({

                    username: "",
                    password: ""
                })

            }

            else {

                alert(
                    response.data.message
                )

                setLformdata({

                    username: "",
                    password: ""
                })
            }

        }

        catch (error) {

            console.log(error)

            alert("Login Failed")
        }
    }

    return (

        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div
                className="card shadow p-4 rounded-4 w-100"
                style={{ maxWidth: "450px" }}
            >

                <h1 className="text-center mb-4 text-success">
                    Login
                </h1>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label fw-bold">
                            Enter Username
                        </label>

                        <input
                            type="text"
                            placeholder='Enter Username'
                            name='username'
                            onChange={handleChange}
                            value={lformdata.username}
                            required={true}
                            className="form-control"
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-bold">
                            Enter Password
                        </label>

                        <input
                            type="password"
                            placeholder='Enter Password'
                            name='password'
                            onChange={handleChange}
                            value={lformdata.password}
                            required={true}
                            className="form-control"
                        />

                    </div>

                    <button className="btn btn-success w-100">

                        Login

                    </button>

                </form>

                <p className="text-center mt-3">

                    Don't have account ?

                    <Link
                        to="/"
                        className="ms-2 text-decoration-none"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>
    )
}

export default Login