import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Header */}
      <div className="header">
        <h1>🚀 Smart Study Hub</h1>
        <p>Boost your productivity with style ✨</p>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard">

        {/* Tasks */}
        <div className="card">
          <h2>📋 Tasks</h2>
          <ul>
            <li>✔ Complete Assignment</li>
            <li>📘 Study React</li>
            <li>🏃 Workout</li>
          </ul>
        </div>

        {/* Pomodoro */}
        <div className="card">
          <h2>⏱️ Pomodoro</h2>
          <h1>25:00</h1>
          <button>Start</button>
        </div>

        {/* Productivity */}
        <div className="card">
          <h2>📊 Productivity</h2>
          <p>75% Completed</p>
        </div>

        {/* Mood */}
        <div className="card">
          <h2>😊 Mood</h2>
          <div className="mood">
            <span>😃</span>
            <span>😐</span>
            <span>😴</span>
          </div>
        </div>

      </div>

    </div>
  );
}

export default App;