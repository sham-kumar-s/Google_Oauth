import React from "react";

const Login = () => {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <button onClick={handleGoogleLogin}>
        Continue with Google 🚀
      </button>
    </div>
  );
};

export default Login;