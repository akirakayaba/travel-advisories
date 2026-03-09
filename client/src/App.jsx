import { useState } from "react";
import Header from "./components/Header.jsx";
import {Snackbar,} from "@mui/material";
import Home from "./components/Home.jsx";
import Bookmark from "./components/Bookmark.jsx";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";
function App() {

  

const theme = createTheme({
  palette: {
    primary: {
      main: "#ff757c",
      // main: "#0e7886",

    }
  }
});

  // Snackbar State & Functions
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const closeSnackbar = () => setSnackbarVisible(false);
  const openSnackbar = (text) => {
    setSnackbarMessage(text);
    setSnackbarVisible(true);
  }


  return (<ThemeProvider theme={theme}>
  <Router>
    <Header appTitle="P1 (RAHUL K.A)" log={openSnackbar}/>

    <Routes>
      <Route path="/" element={<Home log={openSnackbar} />} />
      <Route path="/bookmarks" element={<Bookmark log={openSnackbar}/>} />
    </Routes>
    
    <Snackbar
      sx={{zIndex: 99}}
      open={snackbarVisible}
      autoHideDuration={5000}
      onClose={closeSnackbar}
      message={snackbarMessage}
    />
    </Router>
  </ThemeProvider>);
};

export default App;