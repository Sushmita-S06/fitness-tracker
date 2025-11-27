import React from 'react';

export default function ActivityList({ activities, onDelete }) {
  return (
    <div className="card">
      <h3>Activity List</h3>
      <ul>
        {activities.map(a => (
          <li key={a.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
            <span>{a.date} — {a.name} — {a.calories} kcal</span>
            <button onClick={() => onDelete(a.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
