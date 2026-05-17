import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { BottomNav } from "./components/BottomNav";
import { HomePage } from "./pages/HomePage";
import { RequestRidePage } from "./pages/RequestRidePage";
import { RiderDashboardPage } from "./pages/RiderDashboardPage";
import { TrackRidePage } from "./pages/TrackRidePage";
import { RegisterPage } from "./pages/RegisterPage";
import { ProfilePage } from "./pages/ProfilePage";

function App() {
  return (
    <div className="min-h-screen bg-sand-50 font-jakarta pb-20 md:pb-0">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/request" element={<RequestRidePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/track" element={<TrackRidePage />} />
        <Route path="/dashboard" element={<RiderDashboardPage />} />
      </Routes>
      <BottomNav />
    </div>
  );
}

export default App;
