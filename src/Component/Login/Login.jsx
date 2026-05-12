import "./Login.css";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext, useState } from "react";
import { dataContext } from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useContext(dataContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      toast.success("Login successfully", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } else {
      toast.error("Invalid email or password", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    }
  };

  return (
    <div id="login">
      <form onSubmit={handleSubmit} action="">
        <span className="logintitle">Login Page</span>
        <div className="list">
          <label htmlFor="email">Email</label>
          <input type="text" id="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="list">
          <label htmlFor="pass">Password</label>
          <input type="password" id="pass" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button id="loginbtn">Login</button>
      </form>
      <ToastContainer />
    </div>
  )
}

export default Login;