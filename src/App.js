import { BrowserRouter, Routes, Route } from "react-router-dom";
import StartSession from "./components/StartSession";
import StudentSession from "./components/StudentSession";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartSession />} />
        <Route path="/session/:unique_id" element={<StudentSession />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
