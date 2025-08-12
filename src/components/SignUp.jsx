import React from "react";
import "./Signup.css";

export default function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-container">
        {/* Left Section */}
        <div className="signup-left">
          <img
            src="https://ui-practise.vercel.app/static/images/landingView/logo.png"
            alt="Logo"
            className="signup-logo"
          />
          <p className="signup-text">
            Say hello to global food and beverage producers and suppliers, all
            in one place
          </p>
        </div>

        {/* Right Section */}
        <div className="signup-right">
          <div>
            <h1>
              Let’s get started <br /> with a few simple steps
            </h1>
          </div>
          <div>
            <form>
              <div className="form-group">
                <label>Email</label>
                <input type="email" />
              </div>
              <div className="form-group">
                <label>FullName</label>
                <input type="text" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" />
              </div>
              <button type="submit">Sign up</button>
            </form>
          </div>
          <div className="terms-login">
            <p className="terms">
              By signing up, you agree to our <a href="#">Terms of Service</a>.
            </p>
            <p className="login">
              Already have an account? <a href="#">Log in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
