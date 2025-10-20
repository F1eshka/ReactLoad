// App.js
import { useState } from 'react';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Calculator from './components/Calculator';
import LoginPage from './components/LoginPage'; 
import { Routes, Route, Link } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(currentCount => currentCount + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <nav>
          <Link to="/" style={{ marginRight: '15px' }}>Головна</Link>
          <Link to="/about" style={{ marginRight: '15px' }}>Про нас</Link>
          <Link to="/calculator" style={{ marginRight: '15px' }}>Калькулятор</Link>
          <Link to="/login">Вхід</Link> {}
        </nav>
        <h3 className="counter-display">Підсумок: {count}</h3>
      </header>
      <hr />
      <main>
        <Routes>
          <Route path="/" element={<Home onButtonClick={handleIncrement} />} />
          <Route path="/about" element={<About />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/login" element={<LoginPage />} /> {}
        </Routes>
      </main>
    </div>
  );
}

export default App;
