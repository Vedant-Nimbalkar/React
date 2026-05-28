import React from 'react'

import { Navigate} from 'react-router-dom'

const ProtectedRoute = ({
    children
}) => {

    let validuser =
        localStorage.getItem(
            "token"
        )

    if (!validuser) {

        alert(
            "Login first and then try to access profile page"
        )

        return <Navigate to="/login" />
    }

    return children
}

export default ProtectedRoute