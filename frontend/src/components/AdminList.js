import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminList() {
  const [list, setList] = useState([]);
  useEffect(() => {
    const fetch = async () => {
      try {
        const token = process.env.REACT_APP_ADMIN_TOKEN || '';
        const res = await axios.get('http://localhost:5000/api/admin/list', { headers: { 'x-admin-token': token } });
        setList(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, []);

  return (
    <div className="card">
      <h2>Admin — All Short URLs</h2>
      <table>
        <thead>
          <tr><th>Short</th><th>Original</th><th>Visits</th><th>Created</th></tr>
        </thead>
        <tbody>
          {list.map(u => (
            <tr key={u._id}>
              <td><a href={`${process.env.REACT_APP_BASE_URL || 'http://localhost:3000'}/${u.shortCode}`} target="_blank" rel="noreferrer">{u.shortCode}</a></td>
              <td><a href={u.longUrl} target="_blank" rel="noreferrer">{u.longUrl}</a></td>
              <td>{u.visitCount}</td>
              <td>{new Date(u.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}