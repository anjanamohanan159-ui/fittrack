import { useState } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Workouts from "./pages/Workouts";
import Calender from "./pages/Calender";
import Nutrition from "./pages/Nutrition";
import Videos from "./pages/Videos";
import Reports from "./pages/Reports";
import About from "./pages/About";
import Profiles from "./pages/Profiles";
import { Routes, Route } from 'react-router-dom';
import Pnf from "./pages/Pnf";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

function App() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("themeMode") || "light";
  });

  const toggleTheme = () => {
    const nextMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    localStorage.setItem("themeMode", nextMode);
  };

  // MUI Theme creation based on state
  const theme = createTheme({
    palette: {
      mode,
      primary: { main: "#ff315a" },
      background: {
        default: mode === "dark" ? "#100d16" : "#f7f7fa",
        paper: mode === "dark" ? "#1c1525" : "#ffffff"
      },
      text: {
        primary: mode === "dark" ? "#ffffff" : "#211a2c",
        secondary: mode === "dark" ? "#c4bacb" : "#625b69"
      }
    },
    shape: { borderRadius: 12 },
    typography: { fontFamily: "Arial, sans-serif" }
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Navbar-ilekk mode-um toggleTheme-um props aayi pass cheythu */}
      <Navbar mode={mode} toggleTheme={toggleTheme} />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/calendar" element={<Calender />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profiles />} />
        <Route path='/*' element={<Pnf />} />
      </Routes>

      <Footer />
    </ThemeProvider>
  );
}

export default App;