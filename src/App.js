import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/message")
      .then(response => response.text())
      .then(data => setMessage(data));
  }, []);

  return (
    <div className="App">
      <h1>Full Stack Application</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;