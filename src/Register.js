import { useState } from "react";

function Register({ setIsLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const res = await fetch("/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (data.id) {
      alert("Registered successfully ✅");
      setIsLogin(true);
    } else {
      alert("Error registering ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white p-6 shadow rounded">
        <h2 className="text-xl mb-4">Register</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="bg-green-500 text-white px-4 py-2 w-full"
        >
          Register
        </button>

        <p
          className="mt-3 text-blue-500 cursor-pointer"
          onClick={() => setIsLogin(true)}
        >
          Already have account? Login
        </p>
      </div>
    </div>
  );
}

export default Register;