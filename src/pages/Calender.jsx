
import { useState } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Card,
  CardContent,
  IconButton,
  Chip,
  Stack,
  Divider
} from "@mui/material";

import {
  ChevronLeft,
  ChevronRight,
  Delete,
  Edit,
  CalendarMonth,
  Close
} from "@mui/icons-material";


function Calendar() {

  const today = new Date();

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };


  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(formatDate(today));

  const [date, setDate] = useState(formatDate(today));
  const [workout, setWorkout] = useState("");
  const [type, setType] = useState("Cardio");
  const [time, setTime] = useState("");

  const [activities, setActivities] = useState([]);

  // Edit State

  const [editingId, setEditingId] = useState(null);


  // Previous and Next Month

  const changeMonth = (value) => {

    const nextMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + value,
      1
    );

    setCurrentMonth(nextMonth);

    const firstDate = formatDate(nextMonth);

    setSelectedDate(firstDate);
    setDate(firstDate);

    setEditingId(null);
    setWorkout("");
    setType("Cardio");
    setTime("");

  };


  // Calendar Details

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthName = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  const firstDay = new Date(year, month, 1).getDay();

  const totalDays = new Date(year, month + 1, 0).getDate();


  // Generate Calendar Dates

  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let i = 1; i <= totalDays; i++) {
    calendarDays.push(i);
  }


  // Schedule and Update Workout

  const handleSchedule = (e) => {

    e.preventDefault();

    if (date === "" || workout.trim() === "" || time === "") {
      alert("Please fill all fields");
      return;
    }

    if (editingId !== null) {

      const updatedActivities = activities.map((item) =>

        item.id === editingId
          ? {
              ...item,
              date: date,
              workout: workout.trim(),
              type: type,
              time: time
            }
          : item

      );

      setActivities(updatedActivities);

      alert("Workout updated successfully!");

      setEditingId(null);

    } else {

      const newActivity = {
        id: Date.now(),
        date: date,
        workout: workout.trim(),
        type: type,
        time: time
      };

      setActivities([...activities, newActivity]);

      alert("Workout scheduled successfully!");

    }

    setSelectedDate(date);

    setWorkout("");
    setType("Cardio");
    setTime("");

  };


  // Edit Workout

  const editActivity = (item) => {

    setEditingId(item.id);

    setDate(item.date);
    setWorkout(item.workout);
    setType(item.type);
    setTime(item.time);

    setSelectedDate(item.date);

    // Move calendar to the workout month

    const selected = new Date(item.date + "T00:00:00");

    setCurrentMonth(
      new Date(selected.getFullYear(), selected.getMonth(), 1)
    );

  };


  // Cancel Edit

  const cancelEdit = () => {

    setEditingId(null);

    setWorkout("");
    setType("Cardio");
    setTime("");

    setDate(selectedDate);

  };


  // Delete Workout

  const deleteActivity = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this workout?"
    );

    if (confirmDelete) {

      const updatedActivities = activities.filter(
        (item) => item.id !== id
      );

      setActivities(updatedActivities);

      if (editingId === id) {
        cancelEdit();
      }

      alert("Workout deleted successfully!");

    }

  };


  // Select Calendar Date

  const handleDateClick = (day) => {

    const clickedDate = formatDate(
      new Date(year, month, day)
    );

    setSelectedDate(clickedDate);
    setDate(clickedDate);

    setEditingId(null);

    setWorkout("");
    setType("Cardio");
    setTime("");

  };


  // Selected Date Activities

  const selectedActivities = activities
    .filter((item) => item.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));


  // Monthly Activities

  const monthActivities = activities.filter((item) => {

    const activityDate = new Date(item.date + "T00:00:00");

    return (
      activityDate.getMonth() === month &&
      activityDate.getFullYear() === year
    );

  });


  return (

    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        color: "#111111",
        fontFamily: "Arial, sans-serif"
      }}
    >

      {/* Hero Section */}

      <Box
        sx={{
          minHeight: 280,
          px: { xs: 3, md: "8%" },
          py: 7,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.85), rgba(0,0,0,0.35)), url("https://images.unsplash.com/photo-1540539234-c14a20fb7c7b?w=1500&utm_source=chatgpt.com")',
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >

        <Typography
          sx={{
            color: "#ffffff",
            letterSpacing: 3,
            fontSize: 12,
            fontWeight: "bold"
          }}
        >
          PLAN YOUR FITNESS JOURNEY
        </Typography>

        <Typography
          variant="h2"
          sx={{
            color: "#ffffff",
            fontWeight: "bold",
            fontSize: { xs: 35, md: 60 },
            my: 2
          }}
        >
          STAY{" "}
          <Box component="span" sx={{ color: "#cccccc" }}>
            CONSISTENT.
          </Box>
        </Typography>

        <Typography sx={{ color: "#eeeeee" }}>
          Plan your workouts and make every day count.
        </Typography>

      </Box>


      {/* Calendar Content */}

      <Box sx={{ px: { xs: 2, md: "7%" }, py: 7 }}>

        <Typography
          sx={{
            color: "#777777",
            fontSize: 11,
            letterSpacing: 2,
            fontWeight: "bold"
          }}
        >
          YOUR DAILY ROUTINE
        </Typography>

        <Typography
          variant="h4"
          sx={{
            color: "#111111",
            fontWeight: "bold",
            my: 2,
            mb: 4
          }}
        >
          Workout{" "}
          <Box component="span" sx={{ color: "#777777" }}>
            Calendar
          </Box>
        </Typography>


        {/* Main Layout */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "1.4fr 0.8fr"
            },
            gap: 3,
            alignItems: "start"
          }}
        >


          {/* Calendar Card */}

          <Card
            sx={{
              backgroundColor: "#ffffff",
              color: "#111111",
              border: "1px solid #e5e5e5",
              borderRadius: 2,
              boxShadow: "0 3px 12px rgba(0,0,0,0.05)"
            }}
          >

            <CardContent sx={{ p: { xs: 2, md: 3 } }}>


              {/* Calendar Header */}

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
              >

                <IconButton
                  onClick={() => changeMonth(-1)}
                  sx={{ color: "#111111" }}
                >
                  <ChevronLeft />
                </IconButton>

                <Typography
                  variant="h5"
                  sx={{
                    color: "#111111",
                    fontWeight: "bold",
                    textAlign: "center"
                  }}
                >
                  {monthName}
                </Typography>

                <IconButton
                  onClick={() => changeMonth(1)}
                  sx={{ color: "#111111" }}
                >
                  <ChevronRight />
                </IconButton>

              </Stack>


              {/* Week Days */}

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                  gap: { xs: 0.5, sm: 1 },
                  mb: 1
                }}
              >

                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (

                    <Typography
                      key={day}
                      sx={{
                        color: "#777777",
                        textAlign: "center",
                        fontSize: { xs: 10, sm: 13 },
                        fontWeight: "bold",
                        py: 1
                      }}
                    >
                      {day}
                    </Typography>

                  )
                )}

              </Box>


              {/* Calendar Grid */}

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                  gap: { xs: 0.5, sm: 1 }
                }}
              >

                {calendarDays.map((day, index) => {

                  if (day === null) {

                    return (
                      <Box
                        key={`empty-${index}`}
                        sx={{ minHeight: { xs: 48, sm: 75 } }}
                      />
                    );

                  }

                  const cellDate = formatDate(
                    new Date(year, month, day)
                  );

                  const isSelected = selectedDate === cellDate;

                  const isToday = formatDate(today) === cellDate;

                  const dayActivities = activities.filter(
                    (item) => item.date === cellDate
                  );

                  return (

                    <Button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      sx={{
                        minWidth: 0,
                        minHeight: { xs: 48, sm: 75 },
                        p: 0.5,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        gap: 0.5,
                        borderRadius: 1,
                        textTransform: "none",

                        border: isSelected
                          ? "2px solid #111111"
                          : isToday
                            ? "1px solid #777777"
                            : "1px solid #eeeeee",

                        backgroundColor: isSelected
                          ? "#111111"
                          : "#ffffff",

                        color: isSelected
                          ? "#ffffff"
                          : "#222222",

                        "&:hover": {
                          backgroundColor: isSelected
                            ? "#333333"
                            : "#f5f5f5"
                        }
                      }}
                    >

                      <Typography
                        sx={{
                          fontSize: { xs: 12, sm: 15 },
                          color: "inherit",
                          fontWeight: isSelected ? "bold" : "normal"
                        }}
                      >
                        {day}
                      </Typography>


                      {/* Workout Indicator */}

                      <Stack
                        direction="row"
                        spacing={0.3}
                        justifyContent="center"
                      >

                        {dayActivities.slice(0, 3).map((item) => (

                          <Box
                            key={item.id}
                            sx={{
                              width: 5,
                              height: 5,
                              borderRadius: "50%",
                              backgroundColor: isSelected
                                ? "#ffffff"
                                : "#555555"
                            }}
                          />

                        ))}

                      </Stack>

                    </Button>

                  );

                })}

              </Box>


              {/* Calendar Legend */}

              <Stack
                direction="row"
                spacing={3}
                mt={3}
                flexWrap="wrap"
              >

                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box
                    sx={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: "#111111"
                    }}
                  />

                  <Typography fontSize={11} sx={{ color: "#777777" }}>
                    Selected Date
                  </Typography>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box
                    sx={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: "#888888"
                    }}
                  />

                  <Typography fontSize={11} sx={{ color: "#777777" }}>
                    Workout Scheduled
                  </Typography>
                </Stack>

              </Stack>

              <Divider sx={{ borderColor: "#eeeeee", my: 3 }} />

              <Typography sx={{ color: "#777777", fontSize: 12 }}>
                Total Scheduled Workouts:{" "}

                <Box
                  component="span"
                  sx={{ color: "#111111", fontWeight: "bold" }}
                >
                  {monthActivities.length}
                </Box>
              </Typography>

            </CardContent>

          </Card>


          {/* Schedule Form */}

          <Card
            sx={{
              backgroundColor: "#ffffff",
              color: "#111111",
              border: "1px solid #e5e5e5",
              borderRadius: 2,
              boxShadow: "0 3px 12px rgba(0,0,0,0.05)"
            }}
          >

            <CardContent sx={{ p: 3 }}>

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >

                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ color: "#111111" }}
                >
                  {editingId !== null
                    ? "Edit Workout"
                    : "+ Schedule a Workout"}
                </Typography>

                {editingId !== null && (

                  <IconButton
                    onClick={cancelEdit}
                    sx={{ color: "#555555" }}
                  >
                    <Close />
                  </IconButton>

                )}

              </Stack>

              <Typography
                sx={{
                  color: "#777777",
                  fontSize: 12,
                  mt: 1,
                  mb: 3
                }}
              >
                {editingId !== null
                  ? "Update your workout details."
                  : "Add a new activity to your fitness plan."}
              </Typography>


              <Box
                component="form"
                onSubmit={handleSchedule}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2
                }}
              >

                <TextField
                  label="Select Date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: formatDate(today) }}
                  sx={inputStyle}
                />


                <TextField
                  label="Workout Name"
                  placeholder="Enter workout name"
                  value={workout}
                  onChange={(e) => setWorkout(e.target.value)}
                  fullWidth
                  required
                  sx={inputStyle}
                />


                <TextField
                  select
                  label="Workout Type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  fullWidth
                  sx={inputStyle}
                >

                  <MenuItem value="Cardio">Cardio</MenuItem>
                  <MenuItem value="Yoga">Yoga</MenuItem>
                  <MenuItem value="Dance">Dance</MenuItem>
                  <MenuItem value="Strength">Strength</MenuItem>

                </TextField>


                <TextField
                  label="Workout Time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                  sx={inputStyle}
                />


                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    mt: 1,
                    py: 1.5,
                    backgroundColor: "#111111",
                    color: "#ffffff",
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: "#333333"
                    }
                  }}
                >
                  {editingId !== null
                    ? "UPDATE WORKOUT"
                    : "ADD TO SCHEDULE"}
                </Button>

              </Box>

            </CardContent>

          </Card>

        </Box>


        {/* Selected Date Activities */}

        <Card
          sx={{
            mt: 4,
            backgroundColor: "#ffffff",
            color: "#111111",
            border: "1px solid #e5e5e5",
            borderRadius: 2,
            boxShadow: "0 3px 12px rgba(0,0,0,0.05)"
          }}
        >

          <CardContent sx={{ p: 3 }}>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              gap={1}
              mb={3}
            >

              <Box>

                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ color: "#111111" }}
                >

                  <CalendarMonth
                    sx={{
                      verticalAlign: "middle",
                      color: "#111111",
                      mr: 1
                    }}
                  />

                  Scheduled Activities

                </Typography>

                <Typography
                  sx={{ color: "#777777", fontSize: 12, mt: 1 }}
                >
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    }
                  )}
                </Typography>

              </Box>

              <Chip
                label={`${selectedActivities.length} Activities`}
                sx={{
                  backgroundColor: "#eeeeee",
                  color: "#333333"
                }}
              />

            </Stack>


            {selectedActivities.length > 0 ? (

              <Stack spacing={2}>

                {selectedActivities.map((item) => (

                  <Box
                    key={item.id}
                    sx={{
                      p: 2,
                      backgroundColor: "#f8f8f8",
                      border: "1px solid #eeeeee",
                      borderRadius: 1,

                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 2
                    }}
                  >

                    {/* Workout Details */}

                    <Box sx={{ minWidth: 0 }}>

                      <Typography
                        fontWeight="bold"
                        sx={{
                          color: "#111111",
                          overflowWrap: "anywhere"
                        }}
                      >
                        {item.workout}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        mt={1}
                        flexWrap="wrap"
                      >

                        <Chip
                          label={item.type}
                          size="small"
                          sx={{
                            backgroundColor: "#eeeeee",
                            color: "#333333",
                            fontSize: 10
                          }}
                        />

                        <Typography
                          sx={{
                            color: "#777777",
                            fontSize: 12
                          }}
                        >
                          {item.time}
                        </Typography>

                      </Stack>

                    </Box>


                    {/* Edit and Delete Buttons */}

                    <Stack
                      direction="row"
                      spacing={1}
                      flexShrink={0}
                    >

                      {/* Edit Button */}

                      <IconButton
                        onClick={() => editActivity(item)}
                        title="Edit Workout"
                        sx={{
                          color: "#333333",
                          border: "1px solid #cccccc",
                          borderRadius: 1,
                          "&:hover": {
                            backgroundColor: "#eeeeee"
                          }
                        }}
                      >
                        <Edit />
                      </IconButton>


                      {/* Delete Button */}

                      <IconButton
                        onClick={() => deleteActivity(item.id)}
                        title="Delete Workout"
                        sx={{
                          color: "#555555",
                          border: "1px solid #cccccc",
                          borderRadius: 1,
                          "&:hover": {
                            backgroundColor: "#e5e5e5",
                            color: "#111111"
                          }
                        }}
                      >
                        <Delete />
                      </IconButton>

                    </Stack>

                  </Box>

                ))}

              </Stack>

            ) : (

              <Box
                sx={{
                  textAlign: "center",
                  py: 5
                }}
              >

                <CalendarMonth
                  sx={{
                    fontSize: 45,
                    color: "#999999",
                    mb: 1
                  }}
                />

                <Typography
                  fontWeight="bold"
                  sx={{ color: "#111111" }}
                >
                  No Activities Yet
                </Typography>

                <Typography
                  sx={{
                    color: "#777777",
                    fontSize: 12,
                    mt: 1
                  }}
                >
                  No workouts scheduled for this date.
                </Typography>

              </Box>

            )}

          </CardContent>

        </Card>

      </Box>


      {/* Motivation Section */}

      <Box
        sx={{
          textAlign: "center",
          py: 8,
          px: 2,
          backgroundColor: "#f5f5f5"
        }}
      >

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{
            color: "#111111",
            fontSize: { xs: 23, md: 35 }
          }}
        >
          PLAN IT.{" "}

          <Box component="span" sx={{ color: "#777777" }}>
            DO IT.
          </Box>{" "}

          ACHIEVE IT.
        </Typography>

        <Typography
          sx={{
            color: "#777777",
            fontSize: 13,
            mt: 2
          }}
        >
          A little progress every day adds up to big results.
        </Typography>

      </Box>

    </Box>

  );

}


// MUI Input Styling

const inputStyle = {

  "& .MuiInputLabel-root": {
    color: "#777777"
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#111111"
  },

  "& .MuiOutlinedInput-root": {
    color: "#111111",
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
    color: "#111111",
    colorScheme: "light"
  },

  "& .MuiSvgIcon-root": {
    color: "#555555"
  },

  "& .MuiSelect-icon": {
    color: "#555555"
  }

};


export default Calendar;
