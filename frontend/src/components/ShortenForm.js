import React, { useState } from 'react';
import API from '../api';

export default function ShortenForm() {
  const [longUrl, setLongUrl] = useState('');
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/shorten', { longUrl });
      const code = res.data.shortCode;
      setResult(`${process.env.REACT_APP_BASE_URL || 'http://localhost:3000'}/${code}`);
    } catch (err) {
      alert('Error creating short URL');
      console.error(err);
    }
  };

  return (
    <div className="card">
      <h2>Shorten a URL</h2>
      <form onSubmit={submit}>
        <input value={longUrl} onChange={e => setLongUrl(e.target.value)} placeholder="Enter long URL" />
        <button type="submit">Shorten</button>
      </form>

      {result && (
        <div className="result">
          <p>Short URL:</p>
          <a href={result} target="_blank" rel="noreferrer">{result}</a>
        </div>
      )}
    </div>
  );
}