// src/pages/HomePage.js
import React from 'react';
import './HomePage.css'; // Make sure to link the CSS file

function HomePage() {
  return (
    <div className="homepage-container">
      <div className="logo-container">
        <img src="/mwlogo.png" alt="Logo" className="logo" />
      </div>
      <div className="content">
        <h3 className="headline">Crawling the World</h3>
        <p className="subheadline">Join today.</p>
        <div className="buttons-container">
          <button className="signup-btn google">Sign up with Google</button>
          <button className="signup-btn apple">Sign up with Apple</button>
          <p className="or-text">OR</p>
          <button className="signup-btn create">Create account</button>
        </div>
        <div className="signin-container">
          <p className="already-have-account">Already have an account?</p>
          <button className="signin-btn">Sign in</button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
