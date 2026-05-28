import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");

    alert("Logout Successful");

    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <div className="card p-5 shadow text-center">
        <h1>Dashboard</h1>

        <h3 className="mt-4">
          Welcome, {user.username}
        </h3>

        <p>Email: {user.email}</p>

        <button
          className="btn btn-danger mt-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;