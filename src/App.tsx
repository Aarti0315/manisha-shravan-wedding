import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

import HaveliEntrance from './pages/HaveliEntrance';
import WeddingAnnouncement from './pages/WeddingAnnouncement';
import ScratchCard from './pages/ScratchCard';
import WeddingCelebrations from './pages/WeddingCelebrations';
import VenueDetails from './pages/VenueDetails';

import PersonalInvitation from './pages/PersonalInvitation';
import FinalCelebration from './pages/FinalCelebration';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HaveliEntrance />} />
          <Route path="/announcement" element={<WeddingAnnouncement />} />
          <Route path="/date-reveal" element={<ScratchCard />} />
          <Route path="/celebrations" element={<WeddingCelebrations />} />
          <Route path="/celebrations/:ceremonyId" element={<WeddingCelebrations />} />
          <Route path="/venue" element={<VenueDetails />} />

          <Route path="/personal-invitation" element={<PersonalInvitation />} />
          <Route path="/celebration" element={<FinalCelebration />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
