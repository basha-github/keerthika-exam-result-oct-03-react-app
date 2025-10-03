import Login from "./components/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ExamResult from "./components/ExamResult";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/result" element={<ExamResult />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
