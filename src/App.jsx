import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Medications from "./pages/Medications";
import AddMedication from "./pages/AddMedication";
import Reminder from "./pages/Reminder";
import History from "./pages/History";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

// nested routes with layout and protected route
function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>

        <Route element={<Layout />}>

          <Route path="/" element={<Dashboard />} />
          <Route path="/medications" element={<Medications />} />
          <Route path="/add" element={<AddMedication />} />
          <Route path="/reminders" element={<Reminder />} />
          <Route path="/history" element={<History />} />

        </Route>

      </Route>

    </Routes>
  );
}

export default App;