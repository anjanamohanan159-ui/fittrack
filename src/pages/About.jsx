
import { Box } from "@mui/material";
import { Link } from "react-router-dom";

function About() {
  return (
    <Box sx={{
      "&": {
        minHeight: "100vh",
        background: "#ffffff",
        color: "#111111",
        fontFamily: "Arial, sans-serif",
      },

      "& .about-hero": {
        textAlign: "center",
        padding: "100px 20px",
        background: "linear-gradient(135deg, #111111, #333333)",
      },
      "& .about-hero > p:first-child": {
        color: "#cccccc",
        letterSpacing: "4px",
        fontSize: "13px",
      },
      "& .about-hero h1": {
        fontSize: "45px",
        margin: "20px 0",
        color: "#ffffff",
      },
      "& .about-hero h1 span": {
        color: "#cccccc",
      },
      "& .about-hero p:last-child": {
        color: "#dddddd",
        maxWidth: "650px",
        margin: "auto",
        lineHeight: "1.8",
      },

      "& .about-content": {
        padding: "90px 8%",
        display: "flex",
        alignItems: "center",
        gap: "60px",
      },
      "& .about-image": {
        flex: "1",
      },
      "& .about-image img": {
        width: "100%",
        height: "400px",
        objectFit: "cover",
        borderRadius: "12px",
      },
      "& .about-text": {
        flex: "1",
      },
      "& .about-label": {
        color: "#666666",
        letterSpacing: "3px",
        fontSize: "13px",
      },
      "& .about-text h2": {
        fontSize: "32px",
        lineHeight: "1.4",
        color: "#111111",
      },
      "& .about-text h2 span": {
        color: "#555555",
      },
      "& .about-text p": {
        color: "#666666",
        lineHeight: "1.9",
      },

      "& .about-mission": {
        textAlign: "center",
        padding: "75px 10%",
        background: "#f5f5f5",
      },
      "& .about-mission h2": {
        fontSize: "30px",
        color: "#111111",
      },
      "& .about-mission h2 span": {
        color: "#555555",
      },
      "& .about-mission p": {
        color: "#666666",
        maxWidth: "750px",
        margin: "20px auto 0",
        lineHeight: "1.9",
      },

      "& .about-features": {
        padding: "80px 7%",
        textAlign: "center",
      },
      "& .about-features h2": {
        fontSize: "30px",
        color: "#111111",
      },
      "& .about-features h2 span": {
        color: "#555555",
      },
      "& .about-feature-grid": {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginTop: "45px",
      },
      "& .about-feature-card": {
        background: "#ffffff",
        padding: "30px 20px",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
        transition: "0.3s",
      },
      "& .about-feature-card:hover": {
        transform: "translateY(-8px)",
        borderColor: "#999999",
      },
      "& .about-feature-card h3": {
        color: "#111111",
        fontSize: "30px",
      },
      "& .about-feature-card h4": {
        fontSize: "17px",
        color: "#222222",
      },
      "& .about-feature-card p": {
        color: "#777777",
        fontSize: "14px",
        lineHeight: "1.7",
      },

      "& .about-quote": {
        textAlign: "center",
        padding: "75px 20px",
        background: "#f5f5f5",
      },
      "& .about-quote h2": {
        fontSize: "30px",
        margin: "10px",
        color: "#111111",
      },
      "& .about-quote h2 span": {
        color: "#555555",
      },
      "& .about-quote p": {
        color: "#777777",
        marginTop: "20px",
      },

      // CONTACT SECTION
      "& .about-contact": {
        padding: "80px 8%",
        background: "#ffffff",
        textAlign: "center",
      },
      "& .about-contact h2": {
        fontSize: "30px",
        marginBottom: "15px",
        color: "#111111",
      },
      "& .about-contact h2 span": {
        color: "#555555",
      },
      "& .about-contact > p": {
        color: "#777777",
        marginBottom: "40px",
      },
      "& .about-contact-container": {
        maxWidth: "650px",
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
      },
      "& .about-contact input, & .about-contact textarea": {
        width: "100%",
        padding: "15px",
        background: "#f8f8f8",
        border: "1px solid #dddddd",
        borderRadius: "8px",
        color: "#111111",
        fontSize: "15px",
        outline: "none",
        boxSizing: "border-box",
      },
      "& .about-contact input::placeholder, & .about-contact textarea::placeholder": {
        color: "#888888",
      },
      "& .about-contact textarea": {
        height: "130px",
        resize: "vertical",
      },
      "& .about-contact input:focus, & .about-contact textarea:focus": {
        borderColor: "#555555",
      },
      "& .about-contact button": {
        padding: "14px",
        background: "#111111",
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
      },
      "& .about-contact button:hover": {
        background: "#333333",
      },

      "& .about-footer": {
        textAlign: "center",
        padding: "35px 20px",
        background: "#111111",
      },
      "& .about-footer h2": {
        margin: "0",
        letterSpacing: "2px",
        color: "#ffffff",
      },
      "& .about-footer h2 span": {
        color: "#cccccc",
      },
      "& .about-footer p": {
        color: "#aaaaaa",
        fontSize: "13px",
      },

      "@media (max-width: 900px)": {
        "& .about-content": {
          flexDirection: "column",
        },
        "& .about-feature-grid": {
          gridTemplateColumns: "repeat(2, 1fr)",
        },
      },

      "@media (max-width: 600px)": {
        "& .about-hero h1": {
          fontSize: "30px",
        },
        "& .about-content": {
          padding: "50px 6%",
        },
        "& .about-image img": {
          height: "260px",
        },
        "& .about-feature-grid": {
          gridTemplateColumns: "1fr",
        },
        "& .about-quote h2": {
          fontSize: "22px",
        },
        "& .about-contact": {
          padding: "55px 6%",
        },
      },
    }}>

      {/* HERO SECTION */}
      <section className="about-hero">
        <p>ABOUT FITTRACK</p>
        <h1>YOUR FITNESS. <span>YOUR JOURNEY.</span></h1>
        <p>
          We believe fitness is not just about building muscles.
          It's about building a healthier, stronger and happier life.
        </p>
      </section>

      {/* ABOUT CONTENT */}
      <section className="about-content">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900"
            alt="Fitness training"
          />
        </div>

        <div className="about-text">
          <p className="about-label">OUR STORY</p>
          <h2>MORE THAN JUST A <span>FITNESS TRACKER</span></h2>

          <p>
            FitTrack is designed to make your fitness journey easier
            and more organized. It helps you manage workouts, schedule
            activities, explore nutrition ideas and monitor your progress.
          </p>

          <p>
            Whether you are a beginner or an experienced fitness
            enthusiast, FitTrack helps you stay focused and motivated
            towards your fitness goals.
          </p>
        </div>

      </section>

      {/* MISSION SECTION */}
      <section className="about-mission">
        <h2>OUR <span>MISSION</span></h2>
        <p>
          To make fitness tracking simple, accessible and motivating
          for everyone. We want to encourage healthy habits and help
          people stay consistent with their fitness goals.
        </p>
      </section>

      {/* FEATURES SECTION */}
      <section className="about-features">
        <h2>WHY CHOOSE <span>FITTRACK?</span></h2>

        <div className="about-feature-grid">

          <div className="about-feature-card">
            <h3>01</h3>
            <h4>Workout Management</h4>
            <p>Organize and manage your daily workout activities.</p>
          </div>

          <div className="about-feature-card">
            <h3>02</h3>
            <h4>Smart Scheduling</h4>
            <p>Plan your fitness sessions and maintain consistency.</p>
          </div>

          <div className="about-feature-card">
            <h3>03</h3>
            <h4>Nutrition Guidance</h4>
            <p>Explore healthy food ideas and nutrition tips.</p>
          </div>

          <div className="about-feature-card">
            <h3>04</h3>
            <h4>Progress Tracking</h4>
            <p>Review your workout history and fitness progress.</p>
          </div>

        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="about-quote">
        <h2>DON'T STOP WHEN YOU'RE TIRED.</h2>
        <h2><span>STOP WHEN YOU'RE DONE.</span></h2>
        <p>Your journey to a stronger you starts today.</p>
      </section>

      {/* CONTACT US SECTION */}
      <section className="about-contact">

        <h2>CONTACT <span>US</span></h2>

        <p>
          Have questions or suggestions? We'd love to hear from you.
          Get in touch with the FitTrack team.
        </p>

        <form className="about-contact-container">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            placeholder="Write your message..."
            required
          />

          <button type="submit">
            SEND MESSAGE
          </button>

        </form>

      </section>

    </Box>
  );
}

export default About;
