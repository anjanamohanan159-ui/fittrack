
import { Box } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { users, addUser } from "../services/apiServices";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const response = await users();

      const existingUser = response.data.find(
        (user) => user.email?.toLowerCase() === cleanEmail
      );

      if (existingUser) {
        alert("This email is already registered. Please login.");
        return;
      }

      const userData = {
        name: cleanName,
        email: cleanEmail,
        password: password
      };

      const result = await addUser(userData);

      const newUser = result.data || userData;
      const { password: userPassword, ...safeUser } = newUser;

      localStorage.setItem("currentUser", JSON.stringify(safeUser));

      alert("Registration successful!");
      navigate("/home");

    } catch (err) {
      console.error("Registration error:", err);
      alert("Unable to register. Please make sure JSON Server is running on port 3000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#ffffff",
        color: "#171717",
        fontFamily: "Arial, sans-serif",
        paddingBottom: "30px",

        "& .register-navbar": {
          height: "80px",
          padding: "0 7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        },

        "& .register-logo": {
          color: "#171717",
          textDecoration: "none",
          fontSize: "25px",
          fontWeight: "bold",
          letterSpacing: "2px",
        },

        "& .register-logo span": {
          color: "#777777",
        },

        "& .register-back": {
          color: "#777777",
          textDecoration: "none",
          fontSize: "13px",
        },

        "& .register-back:hover": {
          color: "#171717",
        },

        "& .register-container": {
          width: "85%",
          maxWidth: "1100px",
          minHeight: "650px",
          margin: "20px auto 35px",
          display: "flex",
          background: "#ffffff",
          border: "1px solid #eeeeee",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.07)",
        },

        "& .register-image": {
          width: "45%",
          minHeight: "650px",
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

        "& .register-image-content p:first-child": {
          color: "#eeeeee",
          fontSize: "12px",
          letterSpacing: "3px",
          marginBottom: "20px",
        },

        "& .register-image-content h1": {
          fontSize: "38px",
          lineHeight: "1.3",
          color: "#ffffff",
        },

        "& .register-image-content h1 span": {
          color: "#dddddd",
        },

        "& .register-image-content p:last-child": {
          color: "#eeeeee",
          fontSize: "13px",
          lineHeight: "1.7",
          marginTop: "18px",
        },

        "& .register-form-section": {
          width: "55%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "35px 45px",
        },

        "& .register-form-content": {
          width: "100%",
          maxWidth: "400px",
        },

        "& .register-subtitle": {
          color: "#777777",
          fontSize: "12px",
          fontWeight: "bold",
          letterSpacing: "3px",
          marginBottom: "12px",
        },

        "& .register-form-content h2": {
          fontSize: "27px",
          marginBottom: "10px",
          color: "#171717",
        },

        "& .register-description": {
          color: "#777777",
          fontSize: "13px",
          lineHeight: "1.7",
          marginBottom: "25px",
        },

        "& .register-input-group": {
          marginBottom: "17px",
        },

        "& .register-input-group label": {
          display: "block",
          fontSize: "13px",
          marginBottom: "8px",
          color: "#444444",
          fontWeight: "600",
        },

        "& .register-input-group input": {
          width: "100%",
          padding: "13px",
          background: "#f7f7f7",
          border: "1px solid #dddddd",
          borderRadius: "5px",
          outline: "none",
          color: "#171717",
          fontSize: "13px",
          boxSizing: "border-box",
        },

        "& .register-input-group input:focus": {
          borderColor: "#777777",
          background: "#ffffff",
        },

        "& .register-input-group input::placeholder": {
          color: "#999999",
        },

        "& .register-submit": {
          width: "100%",
          padding: "15px",
          border: "none",
          borderRadius: "5px",
          background: "#171717",
          color: "#ffffff",
          fontWeight: "bold",
          letterSpacing: "2px",
          cursor: "pointer",
          marginTop: "8px",
          transition: "0.3s",
        },

        "& .register-submit:hover": {
          background: "#444444",
        },

        "& .register-submit:disabled": {
          background: "#888888",
          cursor: "not-allowed",
        },

        "& .register-login-text": {
          color: "#777777",
          fontSize: "13px",
          textAlign: "center",
          marginTop: "22px",
        },

        "& .register-login-text a": {
          color: "#171717",
          textDecoration: "none",
          fontWeight: "bold",
        },

        "& .register-login-text a:hover": {
          color: "#777777",
          textDecoration: "underline",
        },

        "@media (max-width: 750px)": {
          "& .register-container": {
            width: "90%",
            flexDirection: "column",
          },

          "& .register-image": {
            width: "100%",
            minHeight: "230px",
            padding: "30px",
            boxSizing: "border-box",
          },

          "& .register-image-content h1": {
            fontSize: "27px",
          },

          "& .register-form-section": {
            width: "100%",
            padding: "35px 25px",
            boxSizing: "border-box",
          },
        },

        "@media (max-width: 450px)": {
          "& .register-navbar": {
            padding: "0 5%",
          },

          "& .register-logo": {
            fontSize: "20px",
          },

          "& .register-container": {
            width: "94%",
          },
        },
      }}
    >

      {/* NAVBAR */}
      <div className="register-navbar">

        <Link to="/" className="register-logo">
          FIT<span>TRACK</span>
        </Link>

        <Link to="/" className="register-back">
          ← Back to Home
        </Link>

      </div>

      {/* REGISTER CONTAINER */}
      <div className="register-container">

        {/* IMAGE SECTION */}
        <div className="register-image">

          <div className="register-image-content">

            <p>START YOUR FITNESS JOURNEY</p>

            <h1>
              BECOME
              <br />
              <span>STRONGER.</span>
            </h1>

            <p>
              Every journey begins with a single step.
              Take yours today with FitTrack.
            </p>

          </div>

        </div>

        {/* FORM SECTION */}
        <div className="register-form-section">

          <div className="register-form-content">

            <p className="register-subtitle">
              JOIN FITTRACK
            </p>

            <h2>Create your account</h2>

            <p className="register-description">
              Sign up and start building a healthier lifestyle.
            </p>

            <form onSubmit={handleRegister}>

              <div className="register-input-group">

                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

              </div>

              <div className="register-input-group">

                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

              <div className="register-input-group">

                <label>Password</label>

                <input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength="6"
                />

              </div>

              <div className="register-input-group">

                <label>Confirm Password</label>

                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

              </div>

              <button
                type="submit"
                className="register-submit"
                disabled={loading}
              >
                {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              </button>

            </form>

            <p className="register-login-text">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>

        </div>

      </div>

    </Box>
  );
}

export default Register;
