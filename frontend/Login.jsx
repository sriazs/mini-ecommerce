import { useState } from "react";
import axios from "axios";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:3000/admin/login", {
                username, password
            });
            localStorage.setItem("token", res.data.token);

            alert("Login successful");
            window.location.href = "/product";

        } catch (err) {
            alert("Invalid username or password");
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh"}}>
            <div className="card p-4 shadow" style={{ width: "350px" }}>
                <h3 className="mb-3 text-center">Admin Login</h3>
    
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input type="text" className="form-control"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
    
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    
                    <button className="btn btn-primary w-100">Login</button>
                </form>
    
            </div>
        </div>
    )
}

export default Login;
