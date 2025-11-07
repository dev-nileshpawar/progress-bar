import { useState } from "react";
import "./App.css";

function App() {
  const [progress, updateProgress] = useState(0);

  const changeProgress = (value) => {
    if (value < 0 || value > 100) return;
    updateProgress(value);
  };

  return (
    <div className="App">
      <input
        type="number"
        value={progress}
        min="0"
        max="100"
        onChange={(e) => changeProgress(Number(e.target.value))}
      />
      <div className="progress-bar-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
        <span className="progress-label">{progress}%</span>
      </div>
    </div>
  );
}

export default App;
