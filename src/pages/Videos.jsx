
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";

function Videos() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const videos = [
    {
      id: 1,
      title: "Full Body Cardio Workout",
      category: "Cardio",
      duration: "20 mins",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700",
      url: "https://www.youtube.com/watch?v=M0uO8X3_tEA"
    },
    {
      id: 2,
      title: "Beginner Running Workout",
      category: "Cardio",
      duration: "15 mins",
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=700",
      url: "https://www.youtube.com/watch?v=4uqGinCaSjs"
    },
    {
      id: 3,
      title: "Morning Yoga for Beginners",
      category: "Yoga",
      duration: "25 mins",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700",
      url: "https://youtu.be/C2RAjUEAoLI?si=tpuUsVmhVpFDpxt4"
    },
    {
      id: 4,
      title: "Relaxing Yoga Session",
      category: "Yoga",
      duration: "30 mins",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700",
      url: "https://youtu.be/yqeirBfn2j4?si=6EFuA0eRQs5l1sgS"
    },
    {
      id: 5,
      title: "Dance Fitness for Beginners",
      category: "Dance",
      duration: "20 mins",
      image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=700",
      url: "https://youtu.be/-UqOkg4NBd4?si=qkRPZLhN8UpwpU1e"
    },
    {
      id: 6,
      title: "Zumba Dance Workout",
      category: "Dance",
      duration: "30 mins",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700",
      url: "https://youtu.be/Glo3oDSt3BY?si=1sQbBdbo7F3Fs8gv"
    },
    {
      id: 7,
      title: "Strength Training Basics",
      category: "Strength",
      duration: "35 mins",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700",
      url: "https://youtu.be/Bj_LahW_y6o?si=PpKefPMALuMRzQMV"
    },
    {
      id: 8,
      title: "Upper Body Workout",
      category: "Strength",
      duration: "25 mins",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700",
      url: "https://youtu.be/sAhnS8sQJkA?si=PLrSOUNJqiEcAJJK"
    }
  ];

  const categories = ["All", "Cardio", "Yoga", "Dance", "Strength"];

  const filteredVideos = videos.filter((video) => {
    const matchCategory =
      category === "All" || video.category === category;

    const matchSearch = video.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <Box sx={{
      background: "#ffffff",
      color: "#111111",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",

      "& .videos-hero": {
        minHeight: "350px",
        padding: { xs: "50px 6%", md: "65px 8%" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: `linear-gradient(90deg, rgba(0,0,0,0.85), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1500")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      },

      "& .videos-hero p:first-child": {
        color: "#ffffff",
        fontSize: "12px",
        letterSpacing: "3px",
      },

      "& .videos-hero h1": {
        color: "#ffffff",
        fontSize: "clamp(38px, 5vw, 65px)",
        lineHeight: "1.2",
        margin: "18px 0",
      },

      "& .videos-hero h1 span": {
        color: "#eeeeee",
      },

      "& .videos-hero p:last-child": {
        color: "#eeeeee",
        fontSize: "14px",
        lineHeight: "1.8",
        maxWidth: "500px",
      },

      "& .videos-content": {
        padding: { xs: "45px 5%", md: "65px 7%" },
      },

      "& .videos-small-title": {
        color: "#777777",
        fontSize: "11px",
        letterSpacing: "2px",
      },

      "& .videos-heading h2": {
        color: "#111111",
        fontSize: "32px",
        marginTop: "12px",
      },

      "& .videos-search": {
        display: "flex",
        alignItems: "center",
        maxWidth: "500px",
        margin: "30px 0 25px",
        padding: "0 15px",
        background: "#ffffff",
        border: "1px solid #cccccc",
        borderRadius: "5px",
      },

      "& .videos-search input": {
        width: "100%",
        padding: "15px 5px",
        background: "transparent",
        border: "none",
        outline: "none",
        color: "#111111",
        fontSize: "13px",
      },

      "& .videos-search input::placeholder": {
        color: "#888888",
      },

      "& .videos-search span": {
        color: "#555555",
        fontSize: "25px",
      },

      "& .videos-filters": {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginBottom: "35px",
      },

      "& .videos-filters button": {
        background: "#ffffff",
        color: "#444444",
        border: "1px solid #cccccc",
        padding: "10px 20px",
        borderRadius: "25px",
        cursor: "pointer",
        transition: "0.3s",
      },

      "& .videos-filters button:hover": {
        background: "#333333",
        color: "white",
        borderColor: "#333333",
      },

      "& .videos-filters button.active-video-filter": {
        background: "#111111",
        color: "white",
        borderColor: "#111111",
      },

      "& .videos-grid": {
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: "22px",
      },

      "& .video-card": {
        background: "#ffffff",
        border: "1px solid #e0e0e0",
        borderRadius: "7px",
        overflow: "hidden",
        transition: "0.3s",
        boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
      },

      "& .video-card:hover": {
        transform: "translateY(-6px)",
        borderColor: "#999999",
        boxShadow: "0 6px 18px rgba(0,0,0,0.09)",
      },

      "& .video-card-image": {
        height: "190px",
        position: "relative",
      },

      "& .video-card-image img": {
        width: "100%",
        height: "100%",
        objectFit: "cover",
      },

      "& .video-play-icon": {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
        color: "#111111",
        paddingLeft: "3px",
      },

      "& .video-duration": {
        position: "absolute",
        bottom: "12px",
        right: "12px",
        background: "rgba(0,0,0,0.8)",
        color: "white",
        padding: "6px 9px",
        fontSize: "10px",
      },

      "& .video-card-content": {
        padding: "18px",
      },

      "& .video-card-content > p": {
        color: "#777777",
        fontSize: "11px",
        marginBottom: "10px",
      },

      "& .video-card-content h3": {
        color: "#111111",
        fontSize: "16px",
        minHeight: "40px",
        marginBottom: "18px",
      },

      "& .video-card-content a": {
        display: "block",
        textAlign: "center",
        padding: "11px",
        color: "#111111",
        border: "1px solid #999999",
        textDecoration: "none",
        fontSize: "11px",
        transition: "0.3s",
      },

      "& .video-card-content a:hover": {
        background: "#111111",
        color: "white",
        borderColor: "#111111",
      },

      "& .no-videos": {
        color: "#777777",
        textAlign: "center",
        padding: "40px",
        gridColumn: "1 / -1",
      },

      "& .videos-motivation": {
        textAlign: "center",
        padding: "65px 20px",
        background: "#f5f5f5",
      },

      "& .videos-motivation h2": {
        color: "#111111",
        fontSize: "clamp(22px, 4vw, 35px)",
      },

      "& .videos-motivation p": {
        color: "#666666",
        fontSize: "13px",
        margin: "18px 0 25px",
      },

      "& .videos-motivation a": {
        display: "inline-block",
        padding: "13px 22px",
        background: "#111111",
        color: "white",
        textDecoration: "none",
        fontSize: "11px",
        transition: "0.3s",
      },

      "& .videos-motivation a:hover": {
        background: "#444444",
      },

      "@media (max-width: 600px)": {
        "& .video-card-image": {
          height: "220px",
        },
      },
    }}>

      {/* HERO */}
      <section className="videos-hero">
        <p>WATCH. LEARN. WORKOUT.</p>

        <h1>
          TRAIN <span>SMARTER.</span>
          <br />
          GET STRONGER.
        </h1>

        <p>
          Learn new exercises and follow guided workout sessions
          to achieve your fitness goals.
        </p>
      </section>

      {/* VIDEO LIST */}
      <section className="videos-content">

        <div className="videos-heading">
          <div>
            <p className="videos-small-title">WORKOUT LIBRARY</p>
            <h2>Explore Videos</h2>
          </div>
        </div>

        {/* SEARCH */}
        <div className="videos-search">
          <input
            type="text"
            placeholder="Search workout videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span>⌕</span>
        </div>

        {/* CATEGORY FILTER */}
        <div className="videos-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active-video-filter" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* VIDEO CARDS */}
        <div className="videos-grid">
          {filteredVideos.length > 0 ? (
            filteredVideos.map((video) => (
              <div className="video-card" key={video.id}>

                <div className="video-card-image">
                  <img src={video.image} alt={video.title} />

                  <span className="video-play-icon">▶</span>

                  <span className="video-duration">
                    {video.duration}
                  </span>
                </div>

                <div className="video-card-content">
                  <p>{video.category}</p>

                  <h3>{video.title}</h3>

                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WATCH VIDEO →
                  </a>
                </div>

              </div>
            ))
          ) : (
            <p className="no-videos">No videos found.</p>
          )}
        </div>

      </section>

      {/* MOTIVATION */}
      <section className="videos-motivation">
        <h2>LEARN SOMETHING NEW. MOVE EVERY DAY.</h2>

        <p>
          Your fitness journey becomes better with every step.
        </p>

        <Link to="/workouts">
          EXPLORE WORKOUTS →
        </Link>
      </section>

    </Box>
  );
}

export default Videos;
