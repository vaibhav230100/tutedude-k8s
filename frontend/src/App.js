import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

function App() {
  const [envVars, setEnvVars] = useState({});
  const [names, setNames] = useState([]);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEnv();
    fetchNames();
  }, []);

  const fetchEnv = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/env`);
      setEnvVars(res.data);
    } catch (err) {
      setError('Failed to fetch env vars');
    }
  };

  const fetchNames = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/names`);
      setNames(res.data);
    } catch (err) {
      setError('Failed to fetch names');
    }
  };

  const addName = async () => {
    if (!newName) return;
    setLoading(true);
    try {
      await axios.post(`${BACKEND_URL}/add-name`, { name: newName });
      setNewName('');
      fetchNames();
    } catch (err) {
      setError('Failed to add name');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Full-Stack App</h1>
      <h2>Environment Variables</h2>
      <ul>
        {Object.entries(envVars).map(([key, value]) => (
          <li key={key}>{key}: {value}</li>
        ))}
      </ul>
      <h2>Add Name</h2>
      <input
        type="text"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={addName} disabled={loading}>Add Name</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{color: 'red'}}>{error}</p>}
      <h2>Names</h2>
      <ul>
        {names.map((name) => (
          <li key={name.id}>{name.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;