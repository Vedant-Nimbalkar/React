import { useState } from 'react'

import {
    useNavigate,
    Link
} from 'react-router-dom'

import API from './api'

const Registration = () => {

    const navigate = useNavigate()

    const [rformdata, setRformdata] = useState({

        username: "",
        email: "",
        password: ""

    })

    function handleChange(e) {

        setRformdata({

            ...rformdata,

            [e.target.name]:
                e.target.value
        })
    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await API.post(

                '/api/register',

                rformdata
            )

            alert(
                "Registration Successful..."
            )

            navigate('/login')

            setRformdata({

                username: "",
                email: "",
                password: ""
            })
        }

        catch (error) {

            console.log(error)

            alert("API Error")
        }
    }

    return (

        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div
                className="card shadow p-4 rounded-4 w-100"
                style={{ maxWidth: "450px" }}
            >

                <h1 className="text-center mb-4 text-primary">
                    Registration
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
                            value={rformdata.username}
                            required={true}
                            className="form-control"
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label fw-bold">
                            Enter Email
                        </label>

                        <input
                            type="email"
                            placeholder='Enter Email'
                            name='email'
                            onChange={handleChange}
                            value={rformdata.email}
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
                            value={rformdata.password}
                            required={true}
                            className="form-control"
                        />

                    </div>

                    <button className="btn btn-primary w-100">

                        Register

                    </button>

                </form>

                <p className="text-center mt-3">

                    Already have account ?

                    <Link
                        to="/login"
                        className="ms-2 text-decoration-none"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>
    )
}

export default Registration