
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Dashboard from "./pages/Dashboard";
import Scan from "./pages/Scan";
import Results from "./pages/Results";
import Settings from "./pages/Settings";
import "./App.css";

function App() {
  const [scanResults, setScanResults] = useState([]);
  const [protectedText, setProtectedText] = useState("");

  const handleScanComplete = (results) => {
    setScanResults(results);
    setProtectedText("");
  };

  const handleRedactionComplete = (text) => {
    setProtectedText(text);
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <header className="topbar">
            <h3>PrivacyDoc Workspace</h3>
            <span className="topbar-status">
              🔒 Secure Browser Mode
            </span>
          </header>

          <div className="page-container">
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    scanCount={scanResults.length > 0 ? 1 : 0}
                    detectionCount={scanResults.length}
                    isProtected={protectedText.length > 0}
                  />
                }
              />

              <Route
                path="/scan"
                element={
                  <Scan
                    onScanComplete={handleScanComplete}
                    onRedactionComplete={handleRedactionComplete}
                  />
                }
              />

              <Route
                path="/results"
                element={
                  <Results
                    detections={scanResults}
                    protectedText={protectedText}
                  />
                }
              />

              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
