
import { Box } from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  // Login cheytha user's details localStorage-il ninn edukkunnu
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : {};
  });

  const [name, setName] = useState(currentUser.name || "FitTrack User");
  const [email, setEmail] = useState(currentUser.email || "user@gmail.com");
  const [age, setAge] = useState(currentUser.age || "22");
  const [goal, setGoal] = useState(currentUser.goal || "Weight Loss");
  const [editing, setEditing] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...currentUser,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      age,
      goal
    };

    // Updated profile details save cheyyunnu
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    setCurrentUser(updatedUser);
    setName(updatedUser.name);
    setEmail(updatedUser.email);

    setEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setName(currentUser.name || "FitTrack User");
    setEmail(currentUser.email || "user@gmail.com");
    setAge(currentUser.age || "22");
    setGoal(currentUser.goal || "Weight Loss");
    setEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
  };

  return (
    <Box
      sx={{
        "&": {
          minHeight: "100vh",
          background: "#ffffff",
          color: "#111111",
          fontFamily: "Arial, sans-serif",
        },
        "& .profile-navbar": {
          padding: "22px 6%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#111111",
          flexWrap: "wrap",
          gap: "20px",
        },
        "& .profile-navbar h2": {
          margin: "0",
          letterSpacing: "2px",
          color: "#ffffff",
        },
        "& .profile-navbar h2 span": {
          color: "#cccccc",
        },
        "& .profile-navbar div": {
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        },
        "& .profile-navbar a": {
          color: "#cccccc",
          textDecoration: "none",
          fontSize: "14px",
        },
        "& .profile-navbar a:hover": {
          color: "#ffffff",
        },
        "& .profile-navbar a.active": {
          color: "#ffffff",
        },
        "& .profile-container": {
          maxWidth: "1000px",
          margin: "auto",
          padding: "55px 25px",
        },
        "& .profile-heading": {
          marginBottom: "35px",
        },
        "& .profile-heading > p:first-child": {
          color: "#666666",
          letterSpacing: "3px",
          fontSize: "13px",
        },
        "& .profile-heading h1": {
          fontSize: "38px",
          margin: "10px 0",
          color: "#111111",
        },
        "& .profile-heading h1 span": {
          color: "#555555",
        },
        "& .profile-heading > p:last-child": {
          color: "#777777",
        },
        "& .profile-card": {
          background: "#ffffff",
          border: "1px solid #e5e5e5",
          borderRadius: "14px",
          padding: "35px",
        },
        "& .profile-top": {
          display: "flex",
          alignItems: "center",
          gap: "22px",
          paddingBottom: "30px",
          borderBottom: "1px solid #e5e5e5",
        },
        "& .profile-avatar": {
          width: "85px",
          height: "85px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #111111, #777777)",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "35px",
          fontWeight: "bold",
        },
        "& .profile-top h2": {
          margin: "0 0 8px",
          color: "#111111",
        },
        "& .profile-top p": {
          color: "#777777",
          margin: "0 0 12px",
        },
        "& .profile-tag": {
          color: "#555555",
          fontSize: "11px",
          letterSpacing: "2px",
        },
        "& .profile-details": {
          padding: "30px 0",
        },
        "& .profile-section-heading": {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "15px",
          marginBottom: "25px",
        },
        "& .profile-section-heading h3": {
          color: "#111111",
        },
        "& .profile-section-heading button": {
          background: "#111111",
          color: "#ffffff",
          border: "none",
          padding: "11px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        },
        "& .profile-section-heading button:hover": {
          background: "#333333",
        },
        "& .save-profile-btn": {
          background: "#111111",
          color: "#ffffff",
          border: "none",
          padding: "11px 20px",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "25px",
        },
        "& .save-profile-btn:hover": {
          background: "#333333",
        },
        "& .profile-form-grid": {
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "25px",
        },
        "& .profile-field": {
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        },
        "& .profile-field label": {
          color: "#555555",
          fontSize: "14px",
        },
        "& .profile-field input": {
          width: "100%",
          padding: "14px",
          borderRadius: "6px",
          border: "1px solid #dddddd",
          background: "#f8f8f8",
          color: "#111111",
          outline: "none",
          boxSizing: "border-box",
        },
        "& .profile-field select": {
          width: "100%",
          padding: "14px",
          borderRadius: "6px",
          border: "1px solid #dddddd",
          background: "#f8f8f8",
          color: "#111111",
          outline: "none",
        },
        "& .profile-field input:disabled": {
          opacity: "0.8",
          cursor: "not-allowed",
        },
        "& .profile-field select:disabled": {
          opacity: "0.8",
          cursor: "not-allowed",
        },
        "& .profile-field input:focus": {
          borderColor: "#555555",
        },
        "& .profile-field select:focus": {
          borderColor: "#555555",
        },
        "& .profile-goal": {
          padding: "20px",
          background: "#f5f5f5",
          borderLeft: "4px solid #111111",
          borderRadius: "6px",
        },
        "& .profile-goal h3": {
          marginTop: "0",
          color: "#111111",
        },
        "& .profile-goal p": {
          color: "#555555",
          marginBottom: "0",
        },
        "& .profile-bottom": {
          textAlign: "right",
          marginTop: "25px",
        },
        "& .profile-bottom a": {
          display: "inline-block",
          padding: "12px 25px",
          color: "#ffffff",
          background: "#111111",
          borderRadius: "6px",
          textDecoration: "none",
        },
        "& .profile-bottom a:hover": {
          background: "#333333",
        },
        "@media (max-width: 650px)": {
          "& .profile-navbar": {
            flexDirection: "column",
          },
          "& .profile-navbar div": {
            justifyContent: "center",
            gap: "14px",
          },
          "& .profile-form-grid": {
            gridTemplateColumns: "1fr",
          },
          "& .profile-card": {
            padding: "22px",
          },
          "& .profile-heading h1": {
            fontSize: "30px",
          },
          "& .profile-section-heading": {
            alignItems: "flex-start",
            flexDirection: "column",
          },
        },
      }}
    >
      <div className="profile-container">
        <div className="profile-heading">
          <p>MY ACCOUNT</p>
          <h1>
            My <span>Profile</span>
          </h1>
          <p>Manage your personal information and fitness goals.</p>
        </div>

        <div className="profile-card">
          <div className="profile-top">
            <div className="profile-avatar">
              {name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2>{name}</h2>
              <p>{email}</p>
              <span className="profile-tag">FITTRACK MEMBER</span>
            </div>
          </div>

          <div className="profile-details">
            <div className="profile-section-heading">
              <h3>Personal Information</h3>

              <button
                type="button"
                onClick={() => {
                  if (editing) {
                    handleCancel();
                  } else {
                    setEditing(true);
                  }
                }}
              >
                {editing ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="profile-form-grid">
                <div className="profile-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!editing}
                    required
                  />
                </div>

                <div className="profile-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!editing}
                    required
                  />
                </div>

                <div className="profile-field">
                  <label>Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    disabled={!editing}
                  />
                </div>

                <div className="profile-field">
                  <label>Fitness Goal</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    disabled={!editing}
                  >
                    <option>Weight Loss</option>
                    <option>Weight Gain</option>
                    <option>Muscle Building</option>
                    <option>Stay Fit</option>
                    <option>Improve Stamina</option>
                  </select>
                </div>
              </div>

              {editing && (
                <button type="submit" className="save-profile-btn">
                  Save Changes
                </button>
              )}
            </form>
          </div>

          <div className="profile-goal">
            <h3>My Fitness Goal</h3>
            <p>{goal}</p>
          </div>
        </div>

        <div className="profile-bottom">
          <Link to="/login" onClick={handleLogout}>
            Logout
          </Link>
        </div>
      </div>
    </Box>
  );
}

export default Profile;
