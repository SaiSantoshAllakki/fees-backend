import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginDashboard from "./components/logindashboard";
import StudentDashboard from "./components/studentdashboard";
import FacultyDashboard from "./components/facultydashboard";
import "./style.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginDashboard />} />
        <Route path="/student/:pin" element={<StudentDashboard />} />
        <Route path="/faculty" element={<FacultyDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;