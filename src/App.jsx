import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import "./index.css";
import Home from "./Component/home";
import PrivacyPolicy from "./Component/PrivacyPolice";
// ✅ Component import सही से करs
function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Home />} />
          <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />

          {/* Example extra routes */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
