import './App.css';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import About from './About';
import Protected from './Protected';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {

  return (
    <BrowserRouter>
      <div className="App">
        <nav className="App-nav">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
