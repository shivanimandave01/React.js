import { useState } from 'react';

function App() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(event) {
    setPassword(event.target.value);
  }

  function togglePassword() {
    setShowPassword(!showPassword);
  }

  return (
    <div>
      <h1>Password</h1>
      <input
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={handleChange}
      />
      <button onClick={togglePassword}>
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default App;