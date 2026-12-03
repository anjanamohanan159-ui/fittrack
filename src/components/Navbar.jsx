
import { useState } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

function Navbar({ mode, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Workouts", path: "/workouts" },
    { name: "Calendar", path: "/calendar" },
    { name: "Nutrition", path: "/nutrition" },
    { name: "Videos", path: "/videos" },
    { name: "Reports", path: "/reports" },
    { name: "About", path: "/about" },
    { name: "Profile", path: "/profile" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (["/", "/login", "/register"].includes(location.pathname)) return null;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#ffffff",
        color: "#111111",
        borderBottom: "1px solid #e5e5e5"
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          flexWrap: "wrap",
          py: 1,
          px: { xs: 2, md: 4 }
        }}
      >
        {/* Logo */}
        <Typography
          variant="h5"
          component={RouterLink}
          to="/home"
          sx={{
            color: "#111111",
            fontWeight: 900,
            letterSpacing: 2,
            textDecoration: "none"
          }}
        >
          FITTRACK
          <Box component="span" sx={{ color: "#777777" }}>
            .
          </Box>
        </Typography>

        {/* Desktop Navigation */}
        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            gap: 0.5
          }}
        >
          {navLinks.map((link) => (
            <Button
              key={link.name}
              component={RouterLink}
              to={link.path}
              sx={{
                color:
                  location.pathname === link.path
                    ? "#111111"
                    : "#666666",
                textTransform: "none",
                fontWeight:
                  location.pathname === link.path ? 800 : 600,
                borderBottom:
                  location.pathname === link.path
                    ? "2px solid #111111"
                    : "2px solid transparent",
                borderRadius: 0,
                "&:hover": {
                  bgcolor: "#f5f5f5",
                  color: "#111111"
                }
              }}
            >
              {link.name}
            </Button>
          ))}

          {/* <IconButton
            onClick={toggleTheme}
            aria-label="Toggle theme"
            sx={{
              color: "#111111",
              "&:hover": { bgcolor: "#f0f0f0" }
            }}
          >
            {mode === "dark" ? (
              <Brightness7Icon />
            ) : (
              <Brightness4Icon />
            )}
          </IconButton> */}

          <Button
            variant="contained"
            onClick={handleLogout}
            sx={{
              bgcolor: "#111111",
              color: "#ffffff",
              fontWeight: 700,
              textTransform: "none",
              px: 2.5,
              borderRadius: 2,
              "&:hover": {
                bgcolor: "#444444"
              }
            }}
          >
            Logout
          </Button>
        </Box>

        {/* Mobile Navigation Icons */}
        <Box
          sx={{
            display: { xs: "flex", lg: "none" },
            alignItems: "center"
          }}
        >
          <IconButton
            onClick={toggleTheme}
            aria-label="Toggle theme"
            sx={{ color: "#111111" }}
          >
            {mode === "dark" ? (
              <Brightness7Icon />
            ) : (
              <Brightness4Icon />
            )}
          </IconButton>

          <IconButton
            sx={{ color: "#111111" }}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Mobile Drawer */}
        <Drawer
          anchor="right"
          open={open}
          onClose={() => setOpen(false)}
          PaperProps={{
            sx: {
              bgcolor: "#ffffff",
              color: "#111111"
            }
          }}
        >
          <Box
            sx={{
              width: 270,
              minHeight: "100%",
              bgcolor: "#ffffff",
              color: "#111111",
              p: 1
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
                letterSpacing: 2,
                p: 2,
                color: "#111111"
              }}
            >
              FITTRACK.
            </Typography>

            <List>
              {navLinks.map((link) => (
                <ListItemButton
                  key={link.name}
                  component={RouterLink}
                  to={link.path}
                  selected={location.pathname === link.path}
                  onClick={() => setOpen(false)}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    "&.Mui-selected": {
                      bgcolor: "#eeeeee",
                      color: "#111111",
                      fontWeight: 700
                    },
                    "&.Mui-selected:hover": {
                      bgcolor: "#e5e5e5"
                    },
                    "&:hover": {
                      bgcolor: "#f5f5f5"
                    }
                  }}
                >
                  <ListItemText
                    primary={link.name}
                    primaryTypographyProps={{
                      fontWeight:
                        location.pathname === link.path ? 700 : 500
                    }}
                  />
                </ListItemButton>
              ))}

              <ListItemButton
                onClick={handleLogout}
                sx={{
                  borderRadius: 2,
                  mt: 1,
                  bgcolor: "#111111",
                  color: "#ffffff",
                  "&:hover": {
                    bgcolor: "#444444"
                  }
                }}
              >
                <ListItemText
                  primary="Logout"
                  primaryTypographyProps={{ fontWeight: 700 }}
                />
              </ListItemButton>
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
