import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function ChartDashboard({ data }) {
  // Aggregate calories by date
  const byDay = {};
  (data || []).forEach(a => {
    const day = a.date || new Date().toISOString().slice(0,10);
    byDay[day] = (byDay[day] || 0) + (Number(a.calories) || 0);
  });
  const chartData = Object.keys(byDay).sort().map(day => ({ name: day, calories: byDay[day] }));

  return (
    <div className="card">
      <h3>Weekly Chart</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="calories" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
