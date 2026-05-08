import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import EmergencyModal from "./components/emergency/EmergencyModal";
import Dashboard from "./pages/Dashboard";
import Emergency from "./pages/Emergency";
import Health from "./pages/Health";
import Reminders from "./pages/Reminders";
import Voice from "./pages/Voice";
import { useEmergency } from "./hooks/useEmergency";

function App() {
  const { isActive, emergencyType, triggerEmergency, dismissEmergency } = useEmergency();

  return (
    <div className="min-h-screen bg-bg-900 relative">
      {/* Ambient blobs */}
      <div className="ambient-red top-0 left-1/4 pointer-events-none" />
      <div className="ambient-cyan bottom-0 right-1/4 pointer-events-none" />

      <Navbar />
      <Sidebar />

      {/* Main content */}
      <main className="pl-16 md:pl-56 pt-16 min-h-screen relative z-10">
        <div className="p-4 md:p-8">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  onSOS={() => triggerEmergency("sos")}
                  onFall={() => triggerEmergency("fall")}
                  onEmergencyTrigger={triggerEmergency}
                />
              }
            />
            <Route
              path="/emergency"
              element={
                <Emergency
                  onSOS={() => triggerEmergency("sos")}
                  onFall={() => triggerEmergency("fall")}
                />
              }
            />
            <Route path="/health" element={<Health />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/voice" element={<Voice onEmergencyTrigger={triggerEmergency} />} />
          </Routes>
        </div>
      </main>

      {/* Global Emergency Modal */}
      <EmergencyModal
        isActive={isActive}
        emergencyType={emergencyType}
        onDismiss={dismissEmergency}
      />
    </div>
  );
}

export default App;
