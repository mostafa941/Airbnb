import "./SignUp.css";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext, useState } from "react";
import { dataContext } from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const { signup } = useContext(dataContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      return;
    }

    const success = signup(name, email, password);
    if (success) {
      toast.success("Sign Up successfully", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } else {
      toast.error("Email already exists!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    }
  };

  return (
    <div id="signup">
      <form onSubmit={handleSubmit} action="">
        <span className="signuptitle">Sign Up Page</span>
        <div className="list">
          <label htmlFor="name">UserName</label>
          <input type="text" id="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="list">
          <label htmlFor="email">Email</label>
          <input type="text" id="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="list">
          <label htmlFor="pass1">Password</label>
          <input type="password" id="pass1" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="list">
          <label htmlFor="conpass1">Confirm Password</label>
          <input type="password" id="conpass1" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </div>
        <button id="signupbtn">Sign Up</button>
      </form>
      <ToastContainer />
    </div>
  )
}

export default SignUp;