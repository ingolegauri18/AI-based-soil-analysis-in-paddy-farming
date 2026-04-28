import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Weather from "./pages/Weather";
import Report from "./pages/report";
import CropRotation from "./pages/croprotation";
import YieldResult from "./pages/yield_result";
import YieldPrediction from "./pages/yield"; // only if you decide to keep input page
import IoTDashboard from "./pages/IoTDashboard";

import SoilForm from "./pages/SoilForm";
import OrganicFarming from "./pages/OrganicFarming";
import Jeevamrut from "./pages/organic/Jeevamrut";
import Result from "./pages/Result";
import PaddyHuskAsh from "./pages/organic/PaddyHuskAsh";
import FishDuckFarming from "./pages/organic/FishDuckFarming";
import TrapCrops from "./pages/organic/TrapCrops";
import AlternateWettingDrying from "./pages/organic/AlternateWettingDrying";
import CertificationSelling from "./pages/organic/CertificationSelling";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/iot-dashboard" element={<IoTDashboard />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/report" element={<Report />} />
        <Route path="/crop-rotation" element={<CropRotation />} />
        <Route path="/yield" element={<YieldPrediction />} />
        <Route path="/yield-result" element={<YieldResult />} />

        <Route path="/soilform" element={<SoilForm />} />
        <Route path="/organic" element={<OrganicFarming />} />
        <Route path="/organic/jeevamrut" element={<Jeevamrut />} />
        <Route path="/organic/paddy-husk-ash" element={<PaddyHuskAsh />} />
        <Route
          path="/organic/fish-duck-farming"
          element={<FishDuckFarming />}
        />
        <Route path="/organic/trap-crops" element={<TrapCrops />} />
        <Route
          path="/organic/alternate-wetting-drying"
          element={<AlternateWettingDrying />}
        />
        <Route
          path="/organic/certification-selling"
          element={<CertificationSelling />}
        />

        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;
