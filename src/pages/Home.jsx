
import { Box } from "@mui/material";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Box sx={{
      "&": {
        background: "#ffffff",
        color: "#171717",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      },

      "& .home-navbar": {
        minHeight: "75px",
        padding: "15px 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px",
        background: "#ffffff",
      },

      "& .home-logo": {
        color: "#171717",
        textDecoration: "none",
        fontSize: "22px",
        fontWeight: "bold",
        letterSpacing: "2px",
      },

      "& .home-footer h2": {
        color: "#171717",
        textDecoration: "none",
        fontSize: "22px",
        fontWeight: "bold",
        letterSpacing: "2px",
      },

      "& .home-logo span": {
        color: "#555555",
      },

      "& .home-footer h2 span": {
        color: "#555555",
      },

      "& .home-nav-links": {
        display: "flex",
        gap: "22px",
      },

      "& .home-nav-links a": {
        color: "#666666",
        textDecoration: "none",
        fontSize: "12px",
        transition: "0.3s",
      },

      "& .home-nav-actions a": {
        color: "#666666",
        textDecoration: "none",
        fontSize: "12px",
        transition: "0.3s",
      },

      "& .home-nav-links a:hover": {
        color: "#111111",
      },

      "& .home-nav-actions a:hover": {
        color: "#111111",
      },

      "& .home-nav-actions": {
        display: "flex",
        alignItems: "center",
        gap: "18px",
      },

      "& .logout-link": {
        border: "1px solid #333333",
        padding: "9px 15px",
      },

      "& .home-hero": {
        minHeight: "520px",
        padding: "80px 8%",
        display: "flex",
        alignItems: "center",
        background: `linear-gradient(
          90deg,
          rgba(0, 0, 0, 0.78),
          rgba(0, 0, 0, 0.25)
        ),
        url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      },

      "& .home-hero-content": {
        maxWidth: "600px",
      },

      "& .home-tag": {
        color: "#777777",
        fontSize: "11px",
        letterSpacing: "3px",
        fontWeight: "bold",
        marginBottom: "20px",
      },

      "& .home-hero .home-tag": {
        color: "#dddddd",
      },

      "& .home-hero h1": {
        fontSize: "clamp(45px, 6vw, 75px)",
        lineHeight: "1.1",
        fontWeight: "900",
        color: "#ffffff",
      },

      "& .home-hero h1 span": {
        color: "#cccccc",
      },

      "& .home-hero-content > p:not(.home-tag)": {
        color: "#eeeeee",
        fontSize: "14px",
        lineHeight: "1.8",
        maxWidth: "430px",
        margin: "22px 0 30px",
      },

      "& .home-primary-btn": {
        display: "inline-block",
        background: "#171717",
        color: "#ffffff",
        padding: "14px 25px",
        textDecoration: "none",
        fontSize: "11px",
        fontWeight: "bold",
        letterSpacing: "1px",
        transition: "0.3s",
      },

      "& .home-primary-btn:hover": {
        background: "#444444",
        color: "#ffffff",
      },

      "& .category-section": {
        padding: "75px 7%",
        background: "#ffffff",
      },

      "& .video-section": {
        padding: "75px 7%",
        background: "#ffffff",
      },

      "& .home-section-heading": {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "35px",
        gap: "15px",
      },

      "& .home-section-heading h2": {
        fontSize: "32px",
        color: "#171717",
      },

      "& .tips-section h2": {
        fontSize: "32px",
        color: "#171717",
      },

      "& .home-section-heading h2 span": {
        color: "#666666",
      },

      "& .tips-section h2 span": {
        color: "#666666",
      },

      "& .home-section-heading > a": {
        color: "#555555",
        textDecoration: "none",
        fontSize: "13px",
      },

      "& .category-grid": {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
      },

      "& .category-card": {
        height: "310px",
        position: "relative",
        overflow: "hidden",
        borderRadius: "7px",
        textDecoration: "none",
        color: "white",
      },

      "& .category-card img": {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transition: "0.4s",
      },

      "& .category-card:hover img": {
        transform: "scale(1.08)",
      },

      "& .category-card::after": {
        content: '""',
        position: "absolute",
        inset: "0",
        background: "linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent 75%)",
      },

      "& .category-info": {
        position: "absolute",
        zIndex: "1",
        bottom: "22px",
        left: "20px",
      },

      "& .category-info span": {
        color: "#cccccc",
        fontSize: "13px",
      },

      "& .category-info h3": {
        margin: "9px 0",
        fontSize: "21px",
      },

      "& .category-info p": {
        color: "#dddddd",
        fontSize: "12px",
      },

      "& .inspiration-section": {
        display: "flex",
        alignItems: "center",
        background: "#f5f5f5",
        minHeight: "480px",
      },

      "& .inspiration-image": {
        width: "50%",
        minHeight: "480px",
        backgroundImage: 'url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      },

      "& .inspiration-content": {
        width: "50%",
        padding: "50px 7%",
      },

      "& .inspiration-content h2": {
        fontSize: "clamp(35px, 4vw, 52px)",
        lineHeight: "1.2",
        color: "#171717",
      },

      "& .inspiration-content h2 span": {
        color: "#666666",
      },

      "& .inspiration-content > p:not(.home-tag)": {
        color: "#666666",
        fontSize: "13px",
        lineHeight: "1.8",
        margin: "22px 0 28px",
      },

      "& .tips-section": {
        padding: "85px 7%",
        textAlign: "center",
        background: "#f7f7f7",
      },

      "& .tips-grid": {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginTop: "45px",
      },

      "& .tip-card": {
        padding: "30px 20px",
        background: "#ffffff",
        border: "1px solid #e5e5e5",
        borderRadius: "7px",
        transition: "0.3s",
      },

      "& .tip-card:hover": {
        transform: "translateY(-7px)",
        borderColor: "#777777",
      },

      "& .tip-icon": {
        fontSize: "35px",
        marginBottom: "18px",
      },

      "& .tip-card h3": {
        fontSize: "17px",
        marginBottom: "12px",
        color: "#171717",
      },

      "& .tip-card p": {
        color: "#777777",
        fontSize: "12px",
        lineHeight: "1.7",
      },

      "& .video-banner": {
        minHeight: "300px",
        display: "flex",
        alignItems: "center",
        padding: "45px",
        background: `linear-gradient(
          90deg,
          rgba(0, 0, 0, 0.78),
          rgba(0, 0, 0, 0.25)
        ),
        url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "8px",
      },

      "& .video-banner p": {
        color: "#dddddd",
        fontSize: "11px",
        letterSpacing: "3px",
      },

      "& .video-banner h2": {
        fontSize: "38px",
        margin: "15px 0 25px",
        color: "#ffffff",
      },

      "& .motivation-section": {
        padding: "75px 20px",
        textAlign: "center",
        background: "#eeeeee",
      },

      "& .motivation-section h2": {
        fontSize: "clamp(25px, 4vw, 38px)",
        color: "#171717",
      },

      "& .motivation-section h2 span": {
        color: "#666666",
      },

      "& .motivation-section p": {
        color: "#666666",
        margin: "18px 0 28px",
        fontSize: "13px",
      },

      "& .home-footer": {
        textAlign: "center",
        padding: "40px 20px",
        background: "#171717",
      },

      "& .home-footer h2": {
        color: "#ffffff",
      },

      "& .home-footer p": {
        color: "#cccccc",
        fontSize: "12px",
        marginTop: "15px",
      },

      "@media (max-width: 1000px)": {
        "& .home-navbar": {
          flexWrap: "wrap",
        },

        "& .home-nav-links": {
          order: "3",
          width: "100%",
          justifyContent: "center",
          flexWrap: "wrap",
        },

        "& .category-grid": {
          gridTemplateColumns: "repeat(2, 1fr)",
        },

        "& .tips-grid": {
          gridTemplateColumns: "repeat(2, 1fr)",
        },
      },

      "@media (max-width: 650px)": {
        "& .home-navbar": {
          padding: "18px 5%",
        },

        "& .home-nav-links": {
          gap: "14px",
        },

        "& .home-nav-links a": {
          fontSize: "10px",
        },

        "& .home-hero": {
          minHeight: "480px",
          padding: "60px 6%",
        },

        "& .category-section": {
          padding: "55px 5%",
        },

        "& .video-section": {
          padding: "55px 5%",
        },

        "& .category-grid": {
          gridTemplateColumns: "1fr",
        },

        "& .tips-grid": {
          gridTemplateColumns: "1fr",
        },

        "& .category-card": {
          height: "280px",
        },

        "& .inspiration-section": {
          flexDirection: "column",
        },

        "& .inspiration-image": {
          width: "100%",
          minHeight: "300px",
        },

        "& .inspiration-content": {
          width: "100%",
          padding: "45px 7%",
        },

        "& .home-section-heading h2": {
          fontSize: "25px",
        },

        "& .tips-section h2": {
          fontSize: "25px",
        },

        "& .video-banner": {
          padding: "25px",
        },

        "& .video-banner h2": {
          fontSize: "27px",
        },
      },
    }}>

      {/* Navbar */}

      {/* Welcome Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <p className="home-tag">WELCOME TO YOUR FITNESS SPACE</p>

          <h1>
            YOUR ONLY
            <br />
            <span>LIMIT IS YOU.</span>
          </h1>

          <p>
            Every small step takes you closer to your goal.
            Stay active, stay healthy and keep pushing forward.
          </p>

          <Link to="/workouts" className="home-primary-btn">
            EXPLORE WORKOUTS →
          </Link>
        </div>
      </section>

      {/* Workout Categories */}
      <section className="category-section">
        <div className="home-section-heading">
          <div>
            <p className="home-tag">FIND YOUR MOVEMENT</p>
            <h2>Explore <span>Workouts</span></h2>
          </div>

          <Link to="/workouts">View All →</Link>
        </div>

        <div className="category-grid">
          <Link to="/workouts" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=700"
              alt="Cardio workout"
            />
            <div className="category-info">
              <span>01</span>
              <h3>CARDIO</h3>
              <p>Improve your endurance</p>
            </div>
          </Link>

          <Link to="/workouts" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700"
              alt="Yoga workout"
            />
            <div className="category-info">
              <span>02</span>
              <h3>YOGA</h3>
              <p>Balance body and mind</p>
            </div>
          </Link>

          <Link to="/workouts" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=700"
              alt="Dance workout"
            />
            <div className="category-info">
              <span>03</span>
              <h3>DANCE</h3>
              <p>Move with energy</p>
            </div>
          </Link>

          <Link to="/workouts" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700"
              alt="Strength training"
            />
            <div className="category-info">
              <span>04</span>
              <h3>STRENGTH</h3>
              <p>Build your strength</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Daily Inspiration */}
      <section className="inspiration-section">
        <div className="inspiration-image"></div>

        <div className="inspiration-content">
          <p className="home-tag">DAILY INSPIRATION</p>

          <h2>
            DON'T STOP
            <br />
            WHEN YOU'RE
            <br />
            <span>TIRED.</span>
          </h2>

          <p>
            Stop when you're done. Consistency is the key
            to building a stronger and healthier lifestyle.
          </p>

          <Link to="/calendar" className="home-primary-btn">
            PLAN YOUR DAY →
          </Link>
        </div>
      </section>

      {/* Healthy Lifestyle */}
      <section className="tips-section">
        <p className="home-tag">LIVE BETTER EVERY DAY</p>

        <h2>Small Habits. <span>Big Changes.</span></h2>

        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">💧</div>
            <h3>Stay Hydrated</h3>
            <p>Drink enough water throughout your day.</p>
          </div>

          <div className="tip-card">
            <div className="tip-icon">🥗</div>
            <h3>Eat Healthy</h3>
            <p>Choose balanced meals to fuel your body.</p>
          </div>

          <div className="tip-card">
            <div className="tip-icon">😴</div>
            <h3>Sleep Well</h3>
            <p>Give your body enough time to recover.</p>
          </div>

          <div className="tip-card">
            <div className="tip-icon">🏃</div>
            <h3>Stay Active</h3>
            <p>Make movement a part of your daily routine.</p>
          </div>
        </div>
      </section>

      {/* Workout Videos */}
      <section className="video-section">
        <div className="home-section-heading">
          <div>
            <p className="home-tag">LEARN AND MOVE</p>
            <h2>Workout <span>Sessions</span></h2>
          </div>

          <Link to="/videos">Explore Videos →</Link>
        </div>

        <div className="video-banner">
          <div>
            <p>READY TO GET STARTED?</p>
            <h2>MAKE YOUR MOVE.</h2>
            <Link to="/videos" className="home-primary-btn">
              EXPLORE VIDEOS →
            </Link>
          </div>
        </div>
      </section>

      {/* Motivation */}
      <section className="motivation-section">
        <h2>YOUR FUTURE SELF IS <span>WATCHING.</span></h2>

        <p>Make today count. One workout at a time.</p>

        <Link to="/workouts" className="home-primary-btn">
          START YOUR WORKOUT
        </Link>
      </section>

    </Box>
  );
}

export default Home;
