import React from 'react';

export default function SummaryCard({ total }) {
  return (
    <div className="card">
      <h3>Total Calories</h3>
      <div style={{ fontSize: 24, fontWeight: 700 }}>{total} kcal</div>
    </div>
  );
}
