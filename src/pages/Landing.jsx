
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  Button,
  Card,
  CardContent,
  Typography,
  Stack
} from "@mui/material";

function Landing() {

  const features = [
    ["01", "Workout Tracking", "Plan and manage your daily fitness activities."],
    ["02", "Nutrition", "Track your meals, calories and water intake."],
    ["03", "Daily Schedule", "Organize your workouts with a fitness calendar."],
    ["04", "Progress Reports", "Monitor your fitness journey and achievements."]
  ];

  return (
    <Box
      sx={{
        bgcolor: "#ffffff",
        color: "#171717",
        minHeight: "100vh"
      }}
    >

      {/* HERO SECTION */}
      <Container maxWidth="lg">

        <Grid
          container
          spacing={5}
          alignItems="center"
          sx={{ py: { xs: 7, md: 12 } }}
        >

          <Grid size={{ xs: 12, md: 7 }}>

            <Typography
              sx={{
                color: "#777777",
                fontWeight: 800,
                letterSpacing: 2,
                mb: 2
              }}
            >
              YOUR FITNESS JOURNEY STARTS HERE
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: 46, md: 70 },
                lineHeight: 1.05,
                fontWeight: 900,
                color: "#111111"
              }}
            >
              BUILD YOUR{" "}
              <Box component="span" sx={{ color: "#777777" }}>
                STRONGER
              </Box>{" "}
              SELF.
            </Typography>

            <Typography
              sx={{
                color: "#777777",
                my: 3,
                maxWidth: 520,
                lineHeight: 1.8
              }}
            >
              Transform your body, improve your lifestyle and achieve
              your fitness goals with FitTrack. Explore gym workouts,
              yoga sessions and dance fitness programs all in one place.
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              flexWrap="wrap"
            >

              <Button
                component={Link}
                to="/register"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#171717",
                  color: "#ffffff",
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "#444444"
                  }
                }}
              >
                Get Started
              </Button>

              <Button
                href="#features"
                sx={{
                  color: "#333333",
                  fontWeight: 700
                }}
              >
                Explore More →
              </Button>

            </Stack>

            {/* STATISTICS */}
            <Grid container spacing={3} sx={{ mt: 4 }}>

              {[
                ["04+", "Workout Types"],
                ["100%", "Dedication"],
                ["24/7", "Track Progress"]
              ].map(([value, label]) => (

                <Grid size={{ xs: 4 }} key={label}>

                  <Typography
                    variant="h4"
                    sx={{
                      color: "#171717",
                      fontWeight: 900
                    }}
                  >
                    {value}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{ color: "#888888" }}
                  >
                    {label}
                  </Typography>

                </Grid>

              ))}

            </Grid>

          </Grid>

          {/* HERO IMAGE */}
          <Grid size={{ xs: 12, md: 5 }}>

            <Box
              sx={{
                minHeight: { xs: 320, md: 460 },
                borderRadius: 4,
                overflow: "hidden",
                display: "flex",
                alignItems: "end",
                p: 4,

                backgroundImage: `
                  linear-gradient(
                    0deg,
                    rgba(0,0,0,0.75),
                    rgba(0,0,0,0.02)
                  ),
                  url(https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop)
                `,

                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >

              <Typography
                color="white"
                variant="h5"
                fontWeight={900}
              >
                MOVE YOUR BODY. LIVE YOUR BEST LIFE.
              </Typography>

            </Box>

          </Grid>

        </Grid>

      </Container>

      {/* FEATURES SECTION */}
      <Box
        id="features"
        sx={{
          py: 9,
          bgcolor: "#f7f7f7"
        }}
      >

        <Container maxWidth="lg">

          <Typography
            sx={{
              color: "#777777",
              textAlign: "center",
              fontWeight: 800,
              letterSpacing: 2
            }}
          >
            WHAT WE OFFER
          </Typography>

          <Typography
            variant="h3"
            textAlign="center"
            fontWeight={900}
            sx={{
              my: 2,
              fontSize: { xs: 28, md: 42 },
              color: "#171717"
            }}
          >
            EVERYTHING YOU NEED TO{" "}
            <Box component="span" sx={{ color: "#777777" }}>
              STAY FIT.
            </Box>
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>

            {features.map(([number, title, desc]) => (

              <Grid
                size={{ xs: 12, sm: 6, md: 3 }}
                key={number}
              >

                <Card
                  sx={{
                    height: "100%",
                    bgcolor: "#ffffff",
                    border: "1px solid #e5e5e5",
                    borderRadius: 3,
                    boxShadow: "none",
                    transition: "0.3s",

                    "&:hover": {
                      transform: "translateY(-7px)",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.08)"
                    }
                  }}
                >

                  <CardContent sx={{ p: 3 }}>

                    <Typography
                      variant="h4"
                      sx={{
                        color: "#777777",
                        fontWeight: 900
                      }}
                    >
                      {number}
                    </Typography>

                    <Typography
                      variant="h6"
                      fontWeight={800}
                      sx={{
                        my: 1,
                        color: "#171717"
                      }}
                    >
                      {title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#777777",
                        fontSize: 14,
                        lineHeight: 1.8
                      }}
                    >
                      {desc}
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

            ))}

          </Grid>

        </Container>

      </Box>

      {/* WORKOUT TYPES SECTION */}
      <Box sx={{ py: 9, bgcolor: "#ffffff" }}>

        <Container maxWidth="lg">

          <Typography
            sx={{
              color: "#777777",
              textAlign: "center",
              fontWeight: 800,
              letterSpacing: 2
            }}
          >
            FIND YOUR MOVEMENT
          </Typography>

          <Typography
            variant="h3"
            textAlign="center"
            fontWeight={900}
            sx={{
              color: "#171717",
              my: 2,
              fontSize: { xs: 28, md: 42 }
            }}
          >
            EXPLORE OUR WORKOUTS
          </Typography>

          <Grid container spacing={3} sx={{ mt: 3 }}>

            {[
              {
                title: "GYM & STRENGTH",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
                desc: "Build strength and improve your fitness."
              },
              {
                title: "YOGA & WELLNESS",
                image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800",
                desc: "Improve flexibility, balance and inner peace."
              },
              {
                title: "DANCE FITNESS",
                image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800",
                desc: "Stay active and enjoy fitness through dance."
              }
            ].map((workout) => (

              <Grid size={{ xs: 12, md: 4 }} key={workout.title}>

                <Card
                  sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: "none",
                    border: "1px solid #eeeeee"
                  }}
                >

                  <Box
                    component="img"
                    src={workout.image}
                    alt={workout.title}
                    sx={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      display: "block"
                    }}
                  />

                  <CardContent sx={{ p: 3 }}>

                    <Typography
                      variant="h6"
                      fontWeight={900}
                      color="#171717"
                    >
                      {workout.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#777777",
                        mt: 1,
                        lineHeight: 1.8
                      }}
                    >
                      {workout.desc}
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

            ))}

          </Grid>

        </Container>

      </Box>

  

    </Box>
  );
}

export default Landing;
