
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/home.jsx";
import Discover from "./components/discover.jsx";
import Borrow from "./components/borrow.jsx";
import Meetups from "./components/meetups.jsx";
import Profile from "./components/profile.jsx";
import { ConnectionProvider } from "./components/connectionContext.jsx";

import "./App.css";

function App() {
  return (
    <ConnectionProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/borrow" element={<Borrow />} />
          <Route path="/meetups" element={<Meetups />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ConnectionProvider>
  );
}

export default App;
