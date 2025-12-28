import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import VaultsPage from './pages/VaultsPage';
import CreatePositionPage from './pages/CreatePositionPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/vaults" element={<VaultsPage />} />
        <Route path="/create" element={<CreatePositionPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;