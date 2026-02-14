import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginDashboard() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!pin.trim()) {
      alert("Please enter a PIN");
      return;
    }

    fetch("http://localhost:5000/api/fees")
      .then(res => res.json())
      .then(data => {
        const student = data.find(f => f.PIN && f.PIN.trim() === pin.trim());
        if (student) {
          navigate(`/student/${student.PIN}`);
        } else {
          alert("PIN not found");
        }
      })
      .catch(err => console.error("Error fetching fees:", err));
  };

  return (
    <div className="box">
      <h2>GIET Polytechnic - 295</h2>
      <input
        type="text"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        placeholder="Enter PIN"
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginDashboard;