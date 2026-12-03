
import { useState, useEffect, useRef } from "react";
import axiosService from "../api/axiosService";

import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Chip,
  TextField,
  Grid,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Divider
} from "@mui/material";

import {
  Search,
  PlayArrow,
  Pause,
  SkipNext,
  Close,
  CheckCircle,
  FitnessCenter,
  Replay
} from "@mui/icons-material";

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [open, setOpen] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const [exercises, setExercises] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [remaining, setRemaining] = useState(5);
  const [running, setRunning] = useState(false);

  const [summary, setSummary] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [calories, setCalories] = useState(0);

  const savedRef = useRef(false);
  const transitionRef = useRef(false);
  const completedRef = useRef(0);

  // Actual workout time
  const elapsedTimeRef = useRef(0);
  const runningStartTimeRef = useRef(null);

  // Pause and calculate elapsed time
  const pauseWorkoutTimer = () => {
    if (runningStartTimeRef.current !== null) {
      elapsedTimeRef.current +=
        (Date.now() - runningStartTimeRef.current) / 1000;

      runningStartTimeRef.current = null;
    }
  };

  // Start / Pause button
  const handleTimerToggle = () => {
    if (running) {
      pauseWorkoutTimer();
      setRunning(false);
    } else {
      runningStartTimeRef.current = Date.now();
      setRunning(true);
    }
  };

  // Fetch workouts
  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await axiosService("GET", "/workouts");

        console.log("Workout data:", response.data);

        setWorkouts(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        console.log("Error fetching workouts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  // Filter workouts
  const filteredWorkouts = workouts.filter((workout) => {
    const matchesSearch = (workout.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || workout.type === category;

    return matchesSearch && matchesCategory;
  });

  const currentExercise = exercises[currentIndex];

  // Start workout
  const startWorkout = (workout) => {
    let workoutExercises = workout.exercises || [];

    // Dance workout: only one video exercise for 30 minutes
    if (workout.type === "Dance") {
      const firstDanceExercise = workoutExercises[0];

      if (!firstDanceExercise?.video) {
        alert("Dance video not found. Please add a video in db.json.");
        return;
      }

      workoutExercises = [
        {
          ...firstDanceExercise,
          name: workout.name,
          duration: 1800
        }
      ];
    }

    if (workoutExercises.length === 0) {
      alert("No exercises available for this workout");
      return;
    }

    setSelectedWorkout(workout);
    setExercises(workoutExercises);
    setCurrentIndex(0);

    setRemaining(
      workout.type === "Dance"
        ? 1800
        : workoutExercises[0].duration || 5
    );

    setRunning(false);

    setSummary(false);
    setCompletedCount(0);
    setCalories(0);

    completedRef.current = 0;
    savedRef.current = false;
    transitionRef.current = false;

    // Reset actual workout time
    elapsedTimeRef.current = 0;
    runningStartTimeRef.current = null;

    setOpen(true);
  };

  // Finish workout and save
  const finishWorkout = async (count) => {
    if (savedRef.current) return;

    savedRef.current = true;

    pauseWorkoutTimer();
    setRunning(false);

    const elapsedSeconds = Math.floor(elapsedTimeRef.current);

    const durationNumber =
      selectedWorkout.type === "Dance"
        ? 30
        : parseInt(selectedWorkout.duration, 10) || 5;

    const totalCalories = Math.round(durationNumber * 5);

    setCalories(totalCalories);
    setCompletedCount(count);

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser?.email) {
      alert("Please login first");
      return;
    }

    const workoutDetails = {
      activityType: "completedWorkout",
      workoutId: selectedWorkout.id,
      workoutName: selectedWorkout.name,
      type: selectedWorkout.type,

      duration:
        selectedWorkout.type === "Dance"
          ? "30 min"
          : selectedWorkout.duration,

      elapsedSeconds: elapsedSeconds,

      completedExercises: count,
      totalExercises: exercises.length,
      calories: totalCalories,
      date: new Date().toISOString().split("T")[0],
      completedAt: new Date().toISOString(),
      status: "Completed",

      userEmail: currentUser.email.trim().toLowerCase()
    };

    try {
      await axiosService("POST", "/schedules", workoutDetails);
      console.log("Workout saved successfully");
    } catch (error) {
      console.log("Error saving workout:", error);
    }

    setSummary(true);
  };

  // Next or skip exercise
  const handleNext = (skip = false) => {
    if (transitionRef.current || summary) return;

    transitionRef.current = true;

    pauseWorkoutTimer();
    setRunning(false);

    if (!skip) {
      completedRef.current += 1;
    }

    if (currentIndex < exercises.length - 1) {
      const nextIndex = currentIndex + 1;

      setCurrentIndex(nextIndex);
      setRemaining(exercises[nextIndex].duration || 5);

      transitionRef.current = false;
    } else {
      finishWorkout(completedRef.current);
    }
  };

  // Timer
  useEffect(() => {
    if (!running || !open || summary) return;

    const timer = setInterval(() => {
      setRemaining((previous) => {
        if (previous <= 1) return 0;
        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running, open, summary]);

  // Automatically move to next exercise
  useEffect(() => {
    if (remaining === 0 && open && running && !summary) {
      handleNext(false);
    }
  }, [remaining, open, running, summary]);

  // Close workout
  const closeWorkout = () => {
    pauseWorkoutTimer();

    setRunning(false);
    setOpen(false);

    setSelectedWorkout(null);
    setExercises([]);
    setCurrentIndex(0);

    setSummary(false);
    setRemaining(5);

    completedRef.current = 0;
    savedRef.current = false;
    transitionRef.current = false;

    elapsedTimeRef.current = 0;
    runningStartTimeRef.current = null;
  };

  // Restart workout
  const restartWorkout = () => {
    if (selectedWorkout) {
      startWorkout(selectedWorkout);
    }
  };

  // Format timer as MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "#ffffff",
        color: "#111111",
        minHeight: "100vh",

        "& .MuiTypography-root": {
          color: "#111111"
        },

        "& .MuiTypography-colorTextSecondary": {
          color: "#777777"
        },

        "& .MuiButton-contained": {
          backgroundColor: "#111111",
          color: "#ffffff",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#333333",
            boxShadow: "none"
          }
        },

        "& .MuiButton-outlined": {
          borderColor: "#cccccc",
          color: "#222222",
          "&:hover": {
            borderColor: "#111111",
            backgroundColor: "#f5f5f5"
          }
        },

        "& .MuiChip-root": {
          backgroundColor: "#eeeeee",
          color: "#333333"
        },

        "& .MuiChip-outlined": {
          backgroundColor: "#ffffff",
          borderColor: "#cccccc"
        }
      }}
    >

      {/* Workout Programs Banner */}

      <Box
        sx={{
          position: "relative",
          minHeight: { xs: 180, md: 250 },
          borderRadius: 3,
          overflow: "hidden",
          mb: 5,
          display: "flex",
          alignItems: "center",
          px: { xs: 3, md: 6 },
          backgroundImage:
            "url(https://i.pinimg.com/1200x/e4/9c/43/e49c43e4f97ea0c88174537e094f8f9e.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        {/* <Box sx={{ maxWidth: 550 }}>
          <Typography
            variant="overline"
            sx={{
              color: "#ffffff",
              letterSpacing: 3,
              fontWeight: "bold"
            }}
          >
            YOUR FITNESS JOURNEY
          </Typography>

          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{
              color: "#ffffff",
              fontSize: { xs: 27, md: 38 },
              mb: 1
            }}
          >
            Workout Programs
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.85)",
              fontSize: { xs: 13, md: 15 }
            }}
          >
            Choose your workout and start your fitness journey.
            Stay active, stay strong!
          </Typography>
        </Box> */}
      </Box>

      {/* Workout Sessions */}

      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mb: 0.5 }}
        >
          Workout Sessions
        </Typography>

        <Typography
          sx={{ color: "#777777" }}
          variant="body2"
        >
          Explore workouts and find the perfect session for you.
        </Typography>
      </Box>

      {/* Search and Filter */}

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", md: "center" }}
        justifyContent="space-between"
        sx={{ mb: 4 }}
      >
        <TextField
          placeholder="Search workouts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="medium"
          sx={{
            width: { xs: "100%", md: 320 },

            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#ffffff",

              "& fieldset": {
                borderColor: "#dddddd"
              },

              "&:hover fieldset": {
                borderColor: "#999999"
              },

              "&.Mui-focused fieldset": {
                borderColor: "#111111"
              }
            },

            "& input": {
              color: "#111111"
            }
          }}
          InputProps={{
            startAdornment: (
              <Search sx={{ mr: 1, color: "#777777" }} />
            )
          }}
        />

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
          sx={{
            justifyContent: { xs: "flex-start", md: "flex-end" }
          }}
        >
          {["All", "Cardio", "Yoga", "Dance", "Strength"].map((item) => (
            <Button
              key={item}
              variant={category === item ? "contained" : "outlined"}
              onClick={() => setCategory(item)}
              sx={{
                borderRadius: 5,
                textTransform: "none",
                px: 2
              }}
            >
              {item}
            </Button>
          ))}
        </Stack>
      </Stack>

      {/* Workout Cards */}

      {loading ? (
        <Typography
          textAlign="center"
          sx={{ py: 5, color: "#777777" }}
        >
          Loading workouts...
        </Typography>
      ) : filteredWorkouts.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <FitnessCenter
            sx={{ fontSize: 55, color: "#999999" }}
          />

          <Typography variant="h6" sx={{ mt: 2 }}>
            No workouts found
          </Typography>

          <Typography sx={{ color: "#777777" }}>
            Try another search or category.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredWorkouts.map((workout) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={workout.id}
              sx={{ display: "flex" }}
            >
              <Card
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  color: "#111111",
                  border: "1px solid #eeeeee",
                  boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 22px rgba(0,0,0,0.10)"
                  }
                }}
              >
                <CardMedia
                  component="img"
                  height="190"
                  image={workout.image}
                  alt={workout.name}
                />

                <CardContent
                  sx={{
                    p: 2.5,
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={1}
                    sx={{ mb: 1.5 }}
                  >
                    <Chip
                      label={workout.type}
                      color="secondary"
                      size="small"
                    />

                    <Chip
                      label={workout.level}
                      size="small"
                      variant="outlined"
                    />
                  </Stack>

                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ mb: 1 }}
                  >
                    {workout.name}
                  </Typography>

                  <Typography
                    sx={{ mb: 2, color: "#777777" }}
                  >
                    Duration: {workout.type === "Dance" ? "30 min" : workout.duration}
                  </Typography>

                  <Box sx={{ mt: "auto" }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<PlayArrow />}
                      onClick={() => startWorkout(workout)}
                      sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        py: 1
                      }}
                    >
                      Start Workout
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Workout Modal */}

      <Dialog
        open={open}
        onClose={closeWorkout}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            backgroundColor: "#ffffff",
            color: "#111111"
          }
        }}
      >
        <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 2 }}
          >
            <Typography variant="h6" fontWeight="bold">
              {summary ? "Workout Completed!" : selectedWorkout?.name}
            </Typography>

            <IconButton
              onClick={closeWorkout}
              sx={{ color: "#111111" }}
            >
              <Close />
            </IconButton>
          </Stack>

          {!summary ? (
            <>
              {/* Exercise Progress */}

              <Box sx={{ mb: 3 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  sx={{ mb: 1 }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: "#777777" }}
                  >
                    Exercise {currentIndex + 1} of {exercises.length}
                  </Typography>
                </Stack>
              </Box>

              {/* Exercise Name */}

              <Typography
                variant="h5"
                fontWeight="bold"
                textAlign="center"
                sx={{ mb: 2 }}
              >
                {currentExercise?.name}
              </Typography>

              {/* Image / Video */}

              {selectedWorkout?.type === "Dance" ? (
                <Box
                  sx={{
                    width: "100%",
                    borderRadius: 2,
                    overflow: "hidden",
                    backgroundColor: "#222222"
                  }}
                >
                  {currentExercise?.video ? (
                    <video
                      src={currentExercise.video}
                      controls
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                        maxHeight: "70vh",
                        objectFit: "contain"
                      }}
                    />
                  ) : (
                    <Typography sx={{ color: "#ffffff", p: 3 }}>
                      Dance video will be added here
                    </Typography>
                  )}
                </Box>
              ) : (
                <Box
                  component="img"
                  src={currentExercise?.image}
                  alt={currentExercise?.name}
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    maxHeight: "70vh",
                    objectFit: "contain",
                    borderRadius: 2
                  }}
                />
              )}

              {/* Description */}

              <Typography
                sx={{
                  mt: 2,
                  mb: 3,
                  lineHeight: 1.7,
                  color: "#777777"
                }}
              >
                {currentExercise?.description}
              </Typography>

              <Divider sx={{ mb: 3, borderColor: "#eeeeee" }} />

              {/* Timer */}

              <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography
                  variant="h2"
                  fontWeight="bold"
                  sx={{
                    fontVariantNumeric: "tabular-nums",
                    color: "#111111"
                  }}
                >
                  {formatTime(remaining)}
                </Typography>

                <Typography sx={{ color: "#777777" }}>
                  {running ? "Workout in progress" : "Ready to start"}
                </Typography>
              </Box>

              {/* Timer Controls */}

              <Stack
                direction="row"
                spacing={1}
                justifyContent="center"
                flexWrap="wrap"
                useFlexGap
              >
                <Button
                  variant="contained"
                  startIcon={running ? <Pause /> : <PlayArrow />}
                  onClick={handleTimerToggle}
                  sx={{ minWidth: 120, textTransform: "none" }}
                >
                  {running ? "Pause" : "Start"}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<SkipNext />}
                  onClick={() => handleNext(true)}
                  sx={{ textTransform: "none" }}
                >
                  Skip
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<Replay />}
                  onClick={() => {
                    pauseWorkoutTimer();
                    setRunning(false);

                    setRemaining(
                      selectedWorkout?.type === "Dance"
                        ? 1800
                        : currentExercise?.duration || 5
                    );
                  }}
                  sx={{ textTransform: "none" }}
                >
                  Reset
                </Button>
              </Stack>
            </>
          ) : (
            /* Completion Summary */

            <Box sx={{ textAlign: "center", py: 3 }}>
              <CheckCircle
                sx={{
                  fontSize: 75,
                  color: "#333333",
                  mb: 2
                }}
              />

              <Typography variant="h5" fontWeight="bold">
                Great Job!
              </Typography>

              <Typography
                sx={{ mt: 1, mb: 3, color: "#777777" }}
              >
                You have completed your workout session.
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: "#0b0b0b"
                    }}
                  >
                    <Typography variant="h5" fontWeight="bold">
                      {completedCount}
                    </Typography>

                    <Typography
                      sx={{ color: "#f3eeee" }}
                      variant="body2"
                    >
                      Exercises completed
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={6}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: "#181717"
                    }}
                  >
                    <Typography variant="h5" fontWeight="bold">
                      {calories}
                    </Typography>

                    <Typography
                      sx={{ color: "#ebe2e2" }}
                      variant="body2"
                    >
                      Estimated calories
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              <Typography
                sx={{ mt: 2, mb: 3, color: "#ede9e9" }}
              >
                {completedCount === exercises.length
                  ? "You completed all exercises. Keep it up!"
                  : "Your workout progress has been saved."}
              </Typography>

              <Stack spacing={2}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={closeWorkout}
                  sx={{ textTransform: "none" }}
                >
                  Done
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  onClick={restartWorkout}
                  sx={{ textTransform: "none" }}
                >
                  Workout Again
                </Button>
              </Stack>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}

export default Workouts;
