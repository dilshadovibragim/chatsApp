import React, { useState } from "react";
import "./Auth.css";
import Logo from "../../images/logo.png";
import { login, register } from "../../api/authRequests";
import { toast } from "react-toastify";
import { useInfoContext } from "../../context/Context";
const Auth = () => {
  const { setCurrentUser } = useInfoContext();
  const [isSignup, setIsSignup] = useState(false);
  const [confirmPass, setConfirmPass] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuthForm = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    setLoading(true);
    try {
      toast.loading("Please wait...");
      let res;

      if (!isSignup) {
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");
        if (password === confirmPassword) {
          setConfirmPass(true);
          res = await register(formData);
        } else {
          setConfirmPass(false);
          toast.dismiss();
          setLoading(false);
          return;
        }
      } else {
        res = await login(formData);
      }
      console.log(res);
      
      setCurrentUser(res.data.user)
      localStorage.setItem('profile', JSON.stringify(res.data.user))
      localStorage.setItem('token', JSON.stringify(res.data.token))
      toast.dismiss();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.dismiss();
      // toast.error(error.response.data.message);
      console.log(error);
      
    }
  };

  return (
    <div className="auth-page">
      <div className="left-side">
        <img src={Logo} alt="" width={300}/>
        <div className="chat-name">
          <h1 className="chat-name-text">Chats App</h1>
          <h5 className="text">Explore with WEBSTAR IT ACADEMY</h5>
        </div>
      </div>

      <div className="right-side">
        <form onSubmit={handleAuthForm} className="auth-form">
          <h3 className="text-h3">{isSignup ? "Login" : "Signup"}</h3>
          {!isSignup && (
            <>
              <div className="">
                <input
                  type="text"
                  name="firstName"
                  className="info-input"
                  placeholder="Enter your firstname"
                  required
                />
              </div>
              <div className="">
                <input
                  type="text"
                  name="lastName"
                  className="info-input"
                  placeholder="Enter your lastname"
                  required
                />
              </div>
            </>
          )}
          <div className="">
            <input
              type="email"
              name="email"
              className="info-input"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="">
            <input
              type="password"
              name="password"
              className="info-input"
              placeholder="Enter your password"
              required
            />
          </div>
          {!isSignup && (
            <div className="">
              <input
                type="password"
                name="confirmPassword"
                className="info-input"
                placeholder=" confirm password"
                required
              />
            </div>
          )}
          {!confirmPass && (
            <span className="confirm-password">
              {" "}
              *Confirm password not same!
            </span>
          )}
          <button disabled={loading} className="info-btn">
            {isSignup ? "Login" : "Signup"}
          </button>
          <span onClick={() => setIsSignup(!isSignup)} className="info-span">
            {isSignup
              ? "Don't have an account Signup"
              : "Already have an account Login"}
          </span>
        </form>
      </div>
    </div>
  );
};

export default Auth;

