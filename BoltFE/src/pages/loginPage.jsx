import React from 'react';
import './css/loginPage.css';

function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-container">
        {/* <div className="logo-container">
          <img 
            src="/logo.jpg" 
            alt="Sioux Technologies" 
            className="login-logo"
          />
        </div> */}
        
        <h1>Sign In</h1>
        
        <form className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>
          
          <div className="form-footer">
            <button 
              type="button" 
              className="login-button"
            >
              Sign In
            </button>
            
            {/* <div className="form-links">
              <a href="#forgot-password" className="forgot-password">
                Forgot password?
              </a>
            </div> */}
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
