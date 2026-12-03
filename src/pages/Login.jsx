
import { Box } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUserByEmail } from "../services/apiServices";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await getUserByEmail(cleanEmail);

      const loggedInUser = response.data.find(
        (user) =>
          user.email?.toLowerCase() === cleanEmail &&
          user.password === password
      );

      if (!loggedInUser) {
        alert("Invalid email or password. Please check your details or register.");
        return;
      }

      const { password: userPassword, ...safeUser } = loggedInUser;

      localStorage.setItem("currentUser", JSON.stringify(safeUser));

      alert("Login successful!");
      navigate("/home");
    } catch (err) {
      console.error("Login error:", err);
      alert("Unable to login. Please make sure JSON Server is running on port 3000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        "&": {
          minHeight: "100vh",
          background: "#ffffff",
          color: "#171717",
          fontFamily: "Arial, sans-serif",
        },

        "& .login-navbar": {
          height: "80px",
          padding: "0 7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        },

        "& .login-logo": {
          color: "#171717",
          textDecoration: "none",
          fontSize: "25px",
          fontWeight: "bold",
          letterSpacing: "2px",
        },

        "& .login-logo span": {
          color: "#777777",
        },

        "& .back-home": {
          color: "#777777",
          textDecoration: "none",
          fontSize: "13px",
        },

        "& .back-home:hover": {
          color: "#171717",
        },

        "& .login-container": {
          width: "85%",
          maxWidth: "1100px",
          minHeight: "580px",
          margin: "30px auto",
          display: "flex",
          background: "#ffffff",
          border: "1px solid #eeeeee",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.07)",
        },

        "& .login-image": {
          width: "48%",
          minHeight: "580px",
          display: "flex",
          alignItems: "flex-end",
          padding: "45px",
          background: `linear-gradient(
            to top,
            rgba(0, 0, 0, 0.75),
            rgba(0, 0, 0, 0.05)
          ), url("https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1000")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        },

        "& .login-image-content p:first-child": {
          color: "#eeeeee",
          fontSize: "12px",
          letterSpacing: "3px",
          marginBottom: "20px",
        },

        "& .login-image-content h1": {
          fontSize: "37px",
          lineHeight: "1.3",
          color: "#ffffff",
        },

        "& .login-image-content h1 span": {
          color: "#dddddd",
        },

        "& .login-image-content p:last-child": {
          color: "#eeeeee",
          fontSize: "13px",
          marginTop: "18px",
        },

        "& .login-form-section": {
          width: "52%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "45px",
        },

        "& .login-form-content": {
          width: "100%",
          maxWidth: "380px",
        },

        "& .login-subtitle": {
          color: "#777777",
          fontSize: "12px",
          fontWeight: "bold",
          letterSpacing: "3px",
          marginBottom: "15px",
        },

        "& .login-form-content h2": {
          fontSize: "28px",
          marginBottom: "12px",
          color: "#171717",
        },

        "& .login-description": {
          color: "#777777",
          fontSize: "13px",
          lineHeight: "1.7",
          marginBottom: "35px",
        },

        "& .login-input-group": {
          marginBottom: "22px",
        },

        "& .login-input-group label": {
          display: "block",
          fontSize: "13px",
          marginBottom: "10px",
          color: "#444444",
        },

        "& .login-input-group input": {
          width: "100%",
          padding: "14px",
          background: "#f7f7f7",
          border: "1px solid #dddddd",
          borderRadius: "5px",
          outline: "none",
          color: "#171717",
          fontSize: "13px",
          boxSizing: "border-box",
        },

        "& .login-input-group input:focus": {
          borderColor: "#777777",
          background: "#ffffff",
        },

        "& .login-input-group input::placeholder": {
          color: "#999999",
        },

        "& .login-options": {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          margin: "5px 0 28px",
          fontSize: "12px",
        },

        "& .login-options label": {
          display: "flex",
          alignItems: "center",
          gap: "7px",
          color: "#555555",
        },

        "& .login-options input": {
          accentColor: "#171717",
        },

        "& .login-options a": {
          color: "#555555",
          textDecoration: "none",
        },

        "& .login-submit": {
          width: "100%",
          padding: "15px",
          border: "none",
          borderRadius: "5px",
          background: "#171717",
          color: "#ffffff",
          fontWeight: "bold",
          letterSpacing: "2px",
          cursor: "pointer",
          transition: "0.3s",
        },

        "& .login-submit:hover": {
          background: "#444444",
        },

        "& .login-submit:disabled": {
          background: "#888888",
          cursor: "not-allowed",
        },

        "& .register-text": {
          color: "#777777",
          fontSize: "13px",
          textAlign: "center",
          marginTop: "28px",
        },

        "& .register-text a": {
          color: "#171717",
          textDecoration: "none",
          fontWeight: "bold",
        },

        "& .register-text a:hover": {
          color: "#777777",
        },

        "@media (max-width: 750px)": {
          "& .login-container": {
            width: "90%",
            flexDirection: "column",
            margin: "20px auto",
          },

          "& .login-image": {
            width: "100%",
            minHeight: "230px",
            padding: "30px",
            boxSizing: "border-box",
          },

          "& .login-image-content h1": {
            fontSize: "27px",
          },

          "& .login-form-section": {
            width: "100%",
            padding: "35px 25px",
            boxSizing: "border-box",
          },
        },

        "@media (max-width: 450px)": {
          "& .login-navbar": {
            padding: "0 5%",
          },

          "& .login-logo": {
            fontSize: "20px",
          },

          "& .login-container": {
            width: "94%",
          },

          "& .login-options": {
            fontSize: "11px",
          },
        },
      }}
    >
      <div className="login-container">

        <div className="login-image">
          <div className="login-image-content">
            <p>WELCOME TO FITTRACK</p>
            <h1>
              YOUR JOURNEY
              <br />
              <span>STARTS HERE.</span>
            </h1>
            <p>Stay focused. Stay strong. Keep moving.</p>
          </div>
        </div>

        <div className="login-form-section">
          <div className="login-form-content">
            <p className="login-subtitle">WELCOME BACK!</p>
            <h2>Login to your account</h2>
            <p className="login-description">
              Enter your details to continue your fitness journey.
            </p>

            <form onSubmit={handleLogin}>
              <div className="login-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="login-input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>


              <button
                type="submit"
                className="login-submit"
               
              >Login
              </button>
            </form>

            <p className="register-text">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>
          </div>
        </div>

      </div>
    </Box>
  );
}

export default Login;
