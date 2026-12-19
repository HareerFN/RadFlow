import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import ComingSoon from "../pages/ComingSoon";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/coming-soon" element={<ComingSoon />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
