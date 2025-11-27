import React, { useState } from 'react';

export default function AddActivity({ onAdd }) {

  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");

  const submit = () => {
    if (!name || !calories) return;

    const activity = {
      name,
      calories: Number(calories),
      date: new Date().toISOString().slice(0, 10)
    };

    onAdd(activity);   // <-- VALID NOW

    setName("");
    setCalories("");
  };

  return (
    <div>
      <h2>Add Activity</h2>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Activity Name"
      />
      <input 
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        placeholder="Calories"
        type="number"
      />
      <button onClick={submit}>Add</button>
    </div>
  );
}
