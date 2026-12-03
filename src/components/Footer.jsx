
import { Box, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import {
  Instagram,
  Facebook,
  YouTube,
  FitnessCenter
} from "@mui/icons-material";

function Footer() {
  const footerLinks = [
    { name: "Home", path: "/home" },
    { name: "Workouts", path: "/workouts" },
    { name: "Nutrition", path: "/nutrition" },
    { name: "Videos", path: "/videos" },
    { name: "About", path: "/about" }
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#111111",
        color: "#ffffff",
        pt: 6,
        pb: 2,
        px: { xs: 3, md: 8 }
      }}
    >
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "2fr 1fr 1fr"
          },
          gap: 5,
          pb: 5
        }}
      >
        {/* Brand Section */}
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              letterSpacing: 2,
              mb: 2
            }}
          >
            FITTRACK
            <Box component="span" sx={{ color: "#999999" }}>
              .
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#aaaaaa",
              lineHeight: 1.8,
              maxWidth: 350,
              fontSize: "14px"
            }}
          >
            Your fitness journey starts here. Stay active,
            eat healthy, track your progress and become
            the best version of yourself.
          </Typography>

          <Box sx={{ display: "flex", gap: 1.5, mt: 3 }}>
            <Button
              component="a"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ minWidth: 40, color: "#ffffff", border: "1px solid #555555",
                "&:hover": { bgcolor: "#333333" } }}
            >
              <Instagram />
            </Button>

            <Button
              component="a"
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ minWidth: 40, color: "#ffffff", border: "1px solid #555555",
                "&:hover": { bgcolor: "#333333" } }}
            >
              <Facebook />
            </Button>

            <Button
              component="a"
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ minWidth: 40, color: "#ffffff", border: "1px solid #555555",
                "&:hover": { bgcolor: "#333333" } }}
            >
              <YouTube />
            </Button>
          </Box>
        </Box>

        {/* Quick Links */}
        <Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, mb: 2 }}
          >
            Quick Links
          </Typography>

          {footerLinks.map((link) => (
            <Typography
              key={link.name}
              component={RouterLink}
              to={link.path}
              sx={{
                display: "block",
                color: "#aaaaaa",
                textDecoration: "none",
                mb: 1.5,
                fontSize: "14px",
                "&:hover": { color: "#ffffff" }
              }}
            >
              {link.name}
            </Typography>
          ))}
        </Box>

        {/* Contact Section */}
        <Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, mb: 2 }}
          >
            Get Started
          </Typography>

          <Typography
            sx={{
              color: "#aaaaaa",
              fontSize: "14px",
              lineHeight: 1.8,
              mb: 2
            }}
          >
            Make fitness a part of your daily routine.
            Start your journey towards a healthier lifestyle.
          </Typography>

          <Button
            component={RouterLink}
            to="/workouts"
            variant="contained"
            startIcon={<FitnessCenter />}
            sx={{
              bgcolor: "#ffffff",
              color: "#111111",
              fontWeight: 700,
              textTransform: "none",
              px: 2.5,
              "&:hover": {
                bgcolor: "#cccccc"
              }
            }}
          >
            Explore Workouts
          </Button>
        </Box>
      </Box>

      {/* Copyright */}
      <Box
        sx={{
          borderTop: "1px solid #444444",
          pt: 2.5,
          textAlign: "center"
        }}
      >
        <Typography
          sx={{
            color: "#888888",
            fontSize: "13px"
          }}
        >
          © {new Date().getFullYear()} FITTRACK. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
