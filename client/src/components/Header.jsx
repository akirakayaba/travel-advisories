import {
  AppBar,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import * as api from "../util/api";
import { useState } from "react";

const Header = (props) => {
  const navigate = useNavigate();

  let refreshDatabase = async () => {
    try {
      let result = await api.util.refreshDatabase();
      if (result.ok) {
        props.log("Database refreshed");
        window.location.reload(); // For later: forces a page refresh
      }
    } catch (e) {
      console.error(e.message);
      props.log(e.message);
    }
  };

  // Determine menu options based on current page
  const menuOptions = [];
  if (location.pathname === "/") {
    menuOptions.push({ label: "Bookmarks", path: "/bookmarks" });
  } else if (location.pathname === "/bookmarks") {
    menuOptions.push({ label: "Home", path: "/" });
  }

  const [anchor, setAnchor] = useState(null);
  return (
    <>
      <AppBar position="sticky">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6" color="#fff" fontWeight="bold">{props.appTitle}</Typography>

          <IconButton color="inherit" onClick={(e) => setAnchor(e.target)}>
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchor}
            open={Boolean(anchor)}
            onClose={() => setAnchor(null)}
          >
            <MenuItem
              onClick={async () => {
                setAnchor(null);
                await refreshDatabase();
              }}
            >
              Refresh Database
            </MenuItem>

           {menuOptions.map((option) => (
            <MenuItem
              key={option.path}
              onClick={() => {
                setAnchor(null);
                navigate(option.path);
              }}
            >
              {option.label}
              </MenuItem>
          ))}
          </Menu>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Header;
