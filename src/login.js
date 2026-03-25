 function Login() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login Page</h2>

      <button
        onClick={() => {
          window.location.href = "http://localhost:5000/auth/google";
        }}
        style={{
          background: "red",
          color: "white",
          padding: "10px 20px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Login with Google 🚀
      </button>
    </div>
  );
}

export default Login;