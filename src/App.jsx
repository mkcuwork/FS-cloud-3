import "./App.css";
import logo from "./logo.svg";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h2>Docker Multi-Stage React App 🚀</h2>
        <p>React app running inside Docker with Nginx!</p>
      </header>
    </div>
  );
}

export default App;

