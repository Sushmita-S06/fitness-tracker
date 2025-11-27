import React, { useState, useEffect } from 'react';
import axios from 'axios';

import Navbar from './Components/Navbar';
import AddActivity from './Components/AddActivity';
import ActivityList from './Components/ActivityList';
import ChartDashboard from './Components/ChartDashboard';
import SummaryCard from './Components/SummaryCard';

function App() {

  const [activities, setActivities] = useState([]);

  // ADD FUNCTION
  const addActivity = (activity) => {
    setActivities([...activities, activity]);
  };

  return (
    <div>
      <Navbar />

      {/* FIX: pass onAdd function */}
      <AddActivity onAdd={addActivity} />

      <SummaryCard total={activities.reduce((sum, a) => sum + a.calories, 0)} />

      <ChartDashboard data={activities} />

      <ActivityList activities={activities} />
    </div>
  );
}

export default App;
