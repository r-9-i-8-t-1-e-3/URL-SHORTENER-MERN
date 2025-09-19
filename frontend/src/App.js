import React from 'react';
import ShortenForm from './components/ShortenForm';
import AdminList from './components/AdminList';
import './styles.css';

function App() {
  return (
    <div className="container">
      <h1>URL Shortener</h1>
      <ShortenForm />
      <hr />
      <AdminList />
    </div>
  );
}

export default App;