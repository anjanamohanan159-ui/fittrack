
import { useEffect, useState, useRef } from "react";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress
} from "@mui/material";

import {
  Download,
  FitnessCenter,
  LocalFireDepartment,
  AccessTime,
  CalendarMonth
} from "@mui/icons-material";

import axiosService from "../api/axiosService";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Reports() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const reportRef = useRef(null);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  const userEmail = currentUser?.email
    ?.trim()
    .toLowerCase();

  // Fetch completed workouts
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axiosService("GET", "/schedules");

        const allWorkouts = Array.isArray(response.data)
          ? response.data
          : [];

        const userWorkouts = allWorkouts.filter((item) => {
          return (
            item.activityType === "completedWorkout" &&
            item.status === "Completed" &&
            item.userEmail?.trim().toLowerCase() === userEmail
          );
        });

        setWorkouts(userWorkouts);

      } catch (error) {
        console.log("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userEmail) {
      fetchReports();
    } else {
      setLoading(false);
    }

  }, [userEmail]);

  // Get actual workout seconds
  const getDurationSeconds = (item) => {
    return Math.floor(Number(item.elapsedSeconds) || 0);
  };

  // Format duration
  const formatDuration = (seconds) => {
    const total = Math.floor(Number(seconds) || 0);

    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;

    if (hrs > 0) {
      return `${hrs} hr ${mins} min ${secs} sec`;
    }

    if (mins > 0) {
      return `${mins} min ${secs} sec`;
    }

    return `${secs} sec`;
  };

  // Total workouts
  const totalWorkouts = workouts.length;

  // Total calories
  const totalCalories = workouts.reduce(
    (total, item) => total + (Number(item.calories) || 0),
    0
  );

  // Total actual workout time
  const totalSeconds = workouts.reduce(
    (total, item) => total + getDurationSeconds(item),
    0
  );

  // Active days
  const activeDays = [
    ...new Set(
      workouts.map((item) => item.date).filter(Boolean)
    )
  ].length;

  // Last 7 days progress
  const lastSevenDays = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();

    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - i);

    const dateString = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");

    const count = workouts.filter(
      (item) => item.date === dateString
    ).length;

    lastSevenDays.push({
      day: date.toLocaleDateString("en-US", {
        weekday: "short"
      }),
      count
    });
  }

  const maxCount = Math.max(
    ...lastSevenDays.map((item) => item.count),
    1
  );

  // Download PDF
  const downloadPDF = async () => {
    if (!reportRef.current) return;

    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        backgroundColor: "#ffffff"
      });

      const image = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imageHeight =
        (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imageHeight;
      let position = 0;

      pdf.addImage(
        image,
        "PNG",
        0,
        position,
        pdfWidth,
        imageHeight
      );

      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight;

        pdf.addPage();

        pdf.addImage(
          image,
          "PNG",
          0,
          position,
          pdfWidth,
          imageHeight
        );

        heightLeft -= pdfHeight;
      }

      pdf.save("FitTrack-Report.pdf");

    } catch (error) {
      console.log("PDF download error:", error);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 8
        }}
      >
        <CircularProgress sx={{ color: "#111111" }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        color: "#111111"
      }}
    >



{/* Reports Banner Image */}

<Box
  component="img"
  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1500"
  alt="Fitness workout"
  sx={{
    width: "100%",
    height: { xs: 180, sm: 240 },
    objectFit: "cover",
    borderRadius: 3,
    mb: 4
  }}
/>

      {/* Heading */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 4
        }}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ color: "#111111" }}
          >
            My Reports
          </Typography>

          <Typography sx={{ mt: 1, color: "#777777" }}>
            Track your fitness progress and workout history.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Download />}
          onClick={downloadPDF}
          sx={{
            borderRadius: 2,
            textTransform: "none",
            backgroundColor: "#111111",
            color: "#ffffff",
            px: 3,
            py: 1,
            "&:hover": {
              backgroundColor: "#333333"
            }
          }}
        >
          Download PDF
        </Button>
      </Box>

      <Box ref={reportRef}>

        {/* Summary Cards */}

        <Grid container spacing={2.5} sx={{ mb: 4 }}>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                height: "100%",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e5e5",
                boxShadow: "none"
              }}
            >
              <CardContent>
                <FitnessCenter
                  sx={{ color: "#111111", fontSize: 32 }}
                />

                <Typography sx={{ mt: 2, color: "#777777" }}>
                  Total Workouts
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight="bold"
                  sx={{ color: "#111111" }}
                >
                  {totalWorkouts}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                height: "100%",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e5e5",
                boxShadow: "none"
              }}
            >
              <CardContent>
                <LocalFireDepartment
                  sx={{ color: "#111111", fontSize: 32 }}
                />

                <Typography sx={{ mt: 2, color: "#777777" }}>
                  Calories Burned
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight="bold"
                  sx={{ color: "#111111" }}
                >
                  {totalCalories}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                height: "100%",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e5e5",
                boxShadow: "none"
              }}
            >
              <CardContent>
                <AccessTime
                  sx={{ color: "#111111", fontSize: 32 }}
                />

                <Typography sx={{ mt: 2, color: "#777777" }}>
                  Total Workout Time
                </Typography>

                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{ mt: 0.5, color: "#111111" }}
                >
                  {formatDuration(totalSeconds)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                borderRadius: 3,
                height: "100%",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e5e5",
                boxShadow: "none"
              }}
            >
              <CardContent>
                <CalendarMonth
                  sx={{ color: "#111111", fontSize: 32 }}
                />

                <Typography sx={{ mt: 2, color: "#777777" }}>
                  Active Days
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight="bold"
                  sx={{ color: "#111111" }}
                >
                  {activeDays}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

        </Grid>

        {/* Weekly Progress */}

        <Card
          sx={{
            borderRadius: 3,
            mb: 4,
            backgroundColor: "#ffffff",
            border: "1px solid #e5e5e5",
            boxShadow: "none"
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ color: "#111111" }}
            >
              Weekly Progress
            </Typography>

            <Typography
              variant="body2"
              sx={{ mb: 3, color: "#777777" }}
            >
              Your completed workouts during the last 7 days.
            </Typography>

            {lastSevenDays.map((item, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 0.7
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: "#555555" }}
                  >
                    {item.day}
                  </Typography>

                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    sx={{ color: "#111111" }}
                  >
                    {item.count} workouts
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={(item.count / maxCount) * 100}
                  sx={{
                    height: 9,
                    borderRadius: 5,
                    backgroundColor: "#eeeeee",
                    "& .MuiLinearProgress-bar": {
                      backgroundColor: "#111111",
                      borderRadius: 5
                    }
                  }}
                />
              </Box>
            ))}
          </CardContent>
        </Card>

        {/* Workout History */}

        <Card
          sx={{
            borderRadius: 3,
            backgroundColor: "#ffffff",
            border: "1px solid #e5e5e5",
            boxShadow: "none"
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ color: "#111111" }}
            >
              Workout History
            </Typography>

            <Typography
              variant="body2"
              sx={{ mb: 3, color: "#777777" }}
            >
              Your completed workout sessions.
            </Typography>

            {workouts.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 5 }}>
                <FitnessCenter
                  sx={{
                    fontSize: 50,
                    color: "#999999"
                  }}
                />

                <Typography
                  variant="h6"
                  sx={{ mt: 2, color: "#111111" }}
                >
                  No workout history found
                </Typography>

                <Typography sx={{ color: "#777777" }}>
                  Complete a workout to see your report here.
                </Typography>
              </Box>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow
                      sx={{
                        backgroundColor: "#100f0f"
                      }}
                    >
                      <TableCell><b>Workout</b></TableCell>
                      <TableCell><b>Type</b></TableCell>
                      <TableCell><b>Duration</b></TableCell>
                      <TableCell><b>Calories</b></TableCell>
                      <TableCell><b>Date</b></TableCell>
                      <TableCell><b>Status</b></TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {workouts
                      .slice()
                      .sort(
                        (a, b) =>
                          new Date(b.completedAt || b.date) -
                          new Date(a.completedAt || a.date)
                      )
                      .map((item) => (
                        <TableRow
                          key={item.id}
                          sx={{
                            "&:hover": {
                              backgroundColor: "#fafafa"
                            }
                          }}
                        >
                          <TableCell>
                            <Typography
                              fontWeight="medium"
                              sx={{ color: "#111111" }}
                            >
                              {item.workoutName}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ color: "#555555" }}>
                            {item.type}
                          </TableCell>

                          <TableCell sx={{ color: "#555555" }}>
                            {formatDuration(
                              getDurationSeconds(item)
                            )}
                          </TableCell>

                          <TableCell sx={{ color: "#555555" }}>
                            {item.calories || 0} kcal
                          </TableCell>

                          <TableCell sx={{ color: "#555555" }}>
                            {item.date
                              ? new Date(
                                  item.date + "T00:00:00"
                                ).toLocaleDateString()
                              : "-"}
                          </TableCell>

                          <TableCell>
                            <Chip
                              label="Completed"
                              size="small"
                              sx={{
                                backgroundColor: "#eeeeee",
                                color: "#111111",
                                fontWeight: 600
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>

      </Box>
    </Box>
  );
}

export default Reports;
