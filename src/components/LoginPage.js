import React, { useState } from 'react';
import Loader from './Loader'; 
import ErrorModal from './ErrorModal'; 
import './LoginPage.css'; 

export default function LoginPage() {
  // --- СТАН ДЛЯ КЕРУВАННЯ ПРОЦЕСОМ ---
  const [isLoading, setIsLoading] = useState(false); 
  const [error, setError] = useState(null); 

  // --- СТАН ДЛЯ ПОЛІВ ФОРМИ ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // --- ФУНКЦІЯ ОБРОБКИ ВІДПРАВКИ ФОРМИ ---
  const handleSubmit = (event) => {
    event.preventDefault(); 

    setIsLoading(true);
    setError(null); 
    setTimeout(() => {
      
      if (password === '12345') {
        alert('Вхід успішний!'); 
      } else {
        setError('Неправильний логін або пароль');
      }

      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Вхід до системи</h2>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Пароль</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {}
        <button type="submit" disabled={isLoading}>
          Увійти
        </button>
      </form>

      {}
      {}
      {isLoading && <Loader />}

      {}
      {error && <ErrorModal message={error} onClose={() => setError(null)} />}
    </div>
  );
}
