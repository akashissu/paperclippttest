import React from 'react';
import './App.css';
import OpportunityCards from './components/OpportunityCards';
import OrganizationProfiles from './components/OrganizationProfiles';
import SignupModal from './components/SignupModal';
import ImpactStats from './components/ImpactStats';
import EventCalendar from './components/EventCalendar';
import VolunteerDashboard from './components/VolunteerDashboard';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to the Volunteering Platform</h1>
      </header>
      <main>
        <OpportunityCards />
        <OrganizationProfiles />
        <SignupModal />
        <ImpactStats />
        <EventCalendar />
        <VolunteerDashboard />
      </main>
    </div>
  );
}

export default App;