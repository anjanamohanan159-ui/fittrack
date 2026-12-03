
import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Chip,
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";

function Nutrition() {

  const [water, setWater] = useState(0);
  const [goal, setGoal] = useState("Healthy Eating");
  const [category, setCategory] = useState("Breakfast");

  const mealData = {

    "Healthy Eating": {
      Breakfast: [
        {
          name: "Oatmeal with Fruits",
          description: "A healthy combination of oats, banana and fresh berries.",
          image: "https://tse1.mm.bing.net/th/id/OIP.2dLBrD5XmBWmKt9BWVCFUwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Avocado Toast",
          description: "Whole grain toast with fresh avocado.",
          image: "https://maryuniverse.com/wp-content/uploads/2026/01/avocado-toast-recipe.png",
        },
        {
          name: "Vegetable Omelette",
          description: "Eggs prepared with fresh vegetables.",
          image: "https://tse4.mm.bing.net/th/id/OIP.H5u3rqbm5JaD6JToZHTvlwHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Fruit Smoothie",
          description: "A refreshing smoothie with banana and berries.",
          image: "https://tse1.mm.bing.net/th/id/OIP.3YWR-mMw4oiQBDU_46-4FwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Lunch: [
        {
          name: "Grilled Chicken Salad",
          description: "Fresh vegetables with grilled chicken.",
          image: "https://tse4.mm.bing.net/th/id/OIP.r9p3zPhvzzRVDFAfpISbiwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Brown Rice Bowl",
          description: "Brown rice served with vegetables.",
          image: "https://ourkitchenrecipe.com/wp-content/uploads/2025/03/Spicy-Turkey-Brown-Rice-Bowls.webp",
        },
        {
          name: "Vegetable Rice",
          description: "Healthy rice with mixed vegetables.",
          image: "https://tse1.mm.bing.net/th/id/OIP.9YC2WLVPQHsm_wvnMrwzwQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Grilled Fish Meal",
          description: "Grilled fish with nutritious side dishes.",
          image: "https://tse3.mm.bing.net/th/id/OIP.7K_YCNAKs9RhsCSsLjvkOAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Snacks: [
        {
          name: "Fresh Fruit Bowl",
          description: "A bowl of seasonal fresh fruits.",
          image: "https://i.pinimg.com/736x/91/4e/fa/914efadc51c759186202ce0bcb893ef9.jpg",
        },
        {
          name: "Almonds and Nuts",
          description: "A handful of healthy nuts.",
          image: "https://tse4.mm.bing.net/th/id/OIP.zz47qNWdkBsyPLTAwnqZAAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Greek Yogurt",
          description: "Protein-rich yogurt with fresh fruits.",
          image: "https://tse2.mm.bing.net/th/id/OIP.KiYRyNBdi7Dpogr783vffAHaGH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Sprout Salad",
          description: "Fresh sprouts with vegetables and lemon.",
          image: "https://www.thesproutingcompany.com/cdn/shop/articles/image_fx__9_large.png?v=1729094037",
        }
      ],

      Dinner: [
        {
          name: "Vegetable Soup",
          description: "A light soup made with fresh vegetables.",
          image: "https://www.sweethomecook.com/wp-content/uploads/2024/11/Vegetable-Soup.jpg",
        },
        {
          name: "Grilled Fish",
          description: "Healthy grilled fish with vegetables.",
          image: "https://tse2.mm.bing.net/th/id/OIP.TWHCGROob1eKypLttoX63gHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Chapati and Dal",
          description: "Whole wheat chapati with protein-rich dal.",
          image: "https://www.shutterstock.com/image-photo/roti-bhaji-indian-vegetarian-thali-600nw-2459607653.jpg",
        },
        {
          name: "Vegetable Salad",
          description: "A nutritious salad with fresh ingredients.",
          image: "https://tse2.mm.bing.net/th/id/OIP.3lzflBSX1hGXw99270y_EQHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ]
    },

    "Weight Gain": {
      Breakfast: [
        {
          name: "Banana Peanut Butter Toast",
          description: "Whole wheat bread with peanut butter and banana.",
          image: "https://tse3.mm.bing.net/th/id/OIP.DI6R6xQn_YaF5G4tjP5nIAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Milk and Oats Bowl",
          description: "Oats with full-fat milk, nuts and dates.",
          image: "https://tse1.mm.bing.net/th/id/OIP.yeasxCYaWbuU7MfHC_z5VQHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Egg and Cheese Sandwich",
          description: "Eggs and cheese in whole grain bread.",
          image: "https://res.cloudinary.com/solin-fitness/image/upload/c_scale,w_800,q_auto,f_auto/single-meal-images/rk0sdopr4rebwfeelsg8",
        },
        {
          name: "Banana Milkshake",
          description: "Milkshake with banana, peanut butter and nuts.",
          image: "https://tse1.mm.bing.net/th/id/OIP.WMq6sxXDVlPyzqU9R7K5jQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Lunch: [
        {
          name: "Chicken Rice Bowl",
          description: "Rice with chicken and healthy fats.",
          image: "https://tse4.mm.bing.net/th/id/OIP.ocE4z7B0JKngmyvLErNClQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Paneer Rice",
          description: "Rice with protein-rich paneer curry.",
          image: "https://tse3.mm.bing.net/th/id/OIP.4gjZndLKIFHnis4pgeN_XAHaE9?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Fish and Rice",
          description: "Rice with fish curry and vegetables.",
          image: "https://tse3.mm.bing.net/th/id/OIP.ugqQgYQHN5zhYcIAncAQtAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Dal and Ghee Rice",
          description: "Rice with dal and a little ghee.",
          image: "https://tse2.mm.bing.net/th/id/OIP.O2Is59VyrxoXG2qm-WkoGwHaHZ?r=0&w=801&h=800&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Snacks: [
        {
          name: "Peanut Butter Sandwich",
          description: "Whole wheat bread with peanut butter.",
          image: "https://tse2.mm.bing.net/th/id/OIP.D9t-0m-rMHXCxI6jOQDL8wHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Banana and Nuts",
          description: "Bananas with almonds and cashews.",
          image: "https://tse3.mm.bing.net/th/id/OIP.bl_zFojNvlMlwhxF32aynAHaJ1?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Dates and Milk",
          description: "Dates served with a glass of milk.",
          image: "https://tse2.mm.bing.net/th/id/OIP.r3yqKR5TdqIMwBQ2b2EEmQHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Dry Fruit Smoothie",
          description: "A calorie-rich smoothie with nuts and milk.",
          image: "https://tse4.mm.bing.net/th/id/OIP.YCnoz4M0U7_OO-Ql_BERmgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Dinner: [
        {
          name: "Chicken Pasta",
          description: "Pasta with chicken and creamy sauce.",
          image: "https://tse1.mm.bing.net/th/id/OIF.aPkw6rNFE6puTSRXJBKKSQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Paneer Chapati",
          description: "Chapati with protein-rich paneer curry.",
          image: "https://i.pinimg.com/736x/3f/1d/5e/3f1d5e2c3b5258ea8e3a6217f075642f.jpg",
        },
        {
          name: "Egg Fried Rice",
          description: "Rice with eggs and vegetables.",
          image: "https://tse4.mm.bing.net/th/id/OIP._beM305xdXUn2KnEenCRdwHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Fish and Potatoes",
          description: "Fish with boiled potatoes and vegetables.",
          image: "https://img.freepik.com/premium-photo/white-fish-fillet-with-vegetables-potatoes-gray-background_1295366-15345.jpg",
        }
      ]
    },

    "Weight Loss": {
      Breakfast: [
        {
          name: "Boiled Eggs",
          description: "Boiled eggs with whole grain toast.",
          image: "https://tse1.mm.bing.net/th/id/OIP.An8E4UyUPXhsyN3z_aMvPgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Oats and Apple",
          description: "Oats with apple slices and cinnamon.",
          image: "https://tse1.mm.bing.net/th/id/OIP.iskcnmx1bhjHJ3lVSCQ6agHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Vegetable Poha",
          description: "Light poha prepared with vegetables.",
          image: "https://tse3.mm.bing.net/th/id/OIP.DJoTQtYKlpDM2ONXDmpWjwHaFL?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Greek Yogurt Bowl",
          description: "Greek yogurt with fresh seasonal fruits.",
          image: "https://tse2.mm.bing.net/th/id/OIP.rmw3vnUxTkL34l5VDOvBtwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Lunch: [
        {
          name: "Vegetable Salad Bowl",
          description: "Fresh vegetables with chickpeas.",
          image: "https://tse1.mm.bing.net/th/id/OIP.JYyYuM7XEfjtiY8UzYqwYwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Grilled Chicken",
          description: "Grilled chicken with steamed vegetables.",
          image: "https://tse1.mm.bing.net/th/id/OIP.MMaMHLxz0tDDqLFYTXQ8cAHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Brown Rice and Dal",
          description: "Brown rice with dal and vegetables.",
          image: "https://tse2.mm.bing.net/th/id/OIP.ydq3OWmBuiETQsjkUsfG6QHaEU?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Grilled Fish Salad",
          description: "Grilled fish with a fresh salad.",
          image: "https://tse2.mm.bing.net/th/id/OIP.t-KUGviKCbm9SBYqXLxOuAHaEJ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ],

      Snacks: [
        {
          name: "Apple Slices",
          description: "Fresh apple slices for a light snack.",
          image: "https://tse4.mm.bing.net/th/id/OIP.je3WGCCa6LKvFGKA-c3aMwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Cucumber Salad",
          description: "Fresh cucumber with lemon and herbs.",
          image: "https://tse1.mm.bing.net/th/id/OIP.WymLP3QUHUhMOZtFiw62qgHaJ4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Roasted Chickpeas",
          description: "Crunchy roasted chickpeas.",
          image: "https://tse2.mm.bing.net/th/id/OIP.v6LWHEhyC1Ooi_MrEpCnJwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Fresh Fruit Bowl",
          description: "Seasonal fruits in a refreshing bowl.",
          image: "https://img.freepik.com/premium-photo/refreshing-bowl-fruit-salad-with-seasonal-fruits-strawberries-pineapple-ai-generated_871188-1353.jpg",
        }
      ],

      Dinner: [
        {
          name: "Vegetable Soup",
          description: "Light soup with fresh vegetables.",
          image: "https://tse4.mm.bing.net/th/id/OIP.yiGwr6QUW0ukKs047qoG8gHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          name: "Grilled Chicken Salad",
          description: "Chicken with fresh green vegetables.",
          image: "https://www.tryeasymeals.com/wp-content/uploads/2026/04/healthy-chicken-and-vegetables-skillet-2026-04-17-025827.webp",
        },
        {
          name: "Chapati and Dal",
          description: "Whole wheat chapati with dal.",
          image: "https://tse1.mm.bing.net/th/id/OIP.9Xd0XJVoHZBd9POYv1QwkAHaEF?r=0&rs=1&pid=ImgDetMain&o=7&rm=3https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
        },
        {
          name: "Steamed Fish",
          description: "Steamed fish with vegetables.",
          image: "https://tse4.mm.bing.net/th/id/OIP.oT6TUM18dCBe7nEs5OnjYAHaJ1?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        }
      ]
    }
  };

  const meals = mealData[goal]?.[category] || [];

  const addWater = () => {
    if (water < 10) {
      setWater(water + 1);
    }
  };

  const removeWater = () => {
    if (water > 0) {
      setWater(water - 1);
    }
  };

  return (
    <Box sx={{
      background: "#ffffff",
      color: "#111111",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>

      {/* HERO - IMAGE UNCHANGED */}
      <Box sx={{
        minHeight: 400,
        px: { xs: 3, md: "8%" },
        py: 8,
        display: "flex",
        alignItems: "center",
        background: `linear-gradient(90deg, rgba(0,0,0,0.85), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1500")`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        <Box maxWidth={550}>
          <Typography sx={{
            color: "#ffffff",
            letterSpacing: 3,
            fontSize: 12
          }}>
            FUEL YOUR BODY
          </Typography>

          <Typography sx={{
            fontSize: { xs: 45, md: 70 },
            fontWeight: "bold",
            lineHeight: 1.1,
            my: 2,
            color: "#ffffff"
          }}>
            EAT WELL.
            <br />
            <Box component="span" sx={{ color: "#ffffff" }}>
              LIVE WELL.
            </Box>
          </Typography>

          <Typography sx={{
            color: "#eeeeee",
            fontSize: 14,
            lineHeight: 1.8
          }}>
            Healthy food choices today create a healthier
            and stronger tomorrow.
          </Typography>
        </Box>
      </Box>

      {/* INTRODUCTION */}
      <Box sx={{
        textAlign: "center",
        py: 7,
        px: 2
      }}>
        <Typography sx={{
          color: "#777777",
          letterSpacing: 2,
          fontSize: 11,
          fontWeight: "bold"
        }}>
          NUTRITION MATTERS
        </Typography>

        <Typography sx={{
          fontSize: 32,
          fontWeight: "bold",
          my: 2,
          color: "#111111"
        }}>
          Healthy Eating, Healthy Living.
        </Typography>

        <Typography sx={{
          color: "#666666",
          maxWidth: 600,
          mx: "auto",
          fontSize: 13,
          lineHeight: 1.8
        }}>
          Give your body the nutrients it needs. Build healthy
          eating habits and make better food choices every day.
        </Typography>
      </Box>

      {/* MEAL FILTER SECTION */}
      <Box sx={{
        px: { xs: 2, md: "7%" },
        py: 6
      }}>
        <Box sx={{ mb: 4 }}>
          <Typography sx={{
            color: "#777777",
            fontSize: 11,
            letterSpacing: 2,
            fontWeight: "bold"
          }}>
            DAILY MEAL IDEAS
          </Typography>

          <Typography sx={{
            fontSize: 32,
            fontWeight: "bold",
            mt: 1,
            color: "#111111"
          }}>
            Suggested Meals
          </Typography>
        </Box>

        {/* GOAL FILTER */}
        <Typography sx={{
          color: "#555555",
          fontSize: 14,
          mb: 2
        }}>
          Choose Your Fitness Goal
        </Typography>

        <ToggleButtonGroup
          value={goal}
          exclusive
          onChange={(e, value) => {
            if (value) setGoal(value);
          }}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            mb: 4,
            "& .MuiToggleButtonGroup-grouped": {
              border: "1px solid #cccccc !important",
              borderRadius: "5px !important"
            }
          }}
        >
          {["Healthy Eating", "Weight Gain", "Weight Loss"].map((item) => (
            <ToggleButton
              key={item}
              value={item}
              sx={{
                color: "#444444",
                px: 3,
                py: 1.2,
                textTransform: "none",
                fontSize: 13,
                "&.Mui-selected": {
                  background: "#111111",
                  color: "white"
                },
                "&.Mui-selected:hover": {
                  background: "#333333"
                }
              }}
            >
              {item}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* CATEGORY FILTER */}
        <Typography sx={{
          color: "#555555",
          fontSize: 14,
          mb: 2
        }}>
          Select Meal Category
        </Typography>

        <Box sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 4
        }}>
          {["Breakfast", "Lunch", "Snacks", "Dinner"].map((item) => (
            <Button
              key={item}
              onClick={() => setCategory(item)}
              variant={category === item ? "contained" : "outlined"}
              sx={{
                background: category === item ? "#111111" : "transparent",
                borderColor: "#cccccc",
                color: category === item ? "white" : "#333333",
                textTransform: "none",
                px: 3,
                "&:hover": {
                  background: "#333333",
                  color: "white",
                  borderColor: "#333333"
                }
              }}
            >
              {item}
            </Button>
          ))}
        </Box>

        {/* SELECTED FILTER DETAILS */}
        <Typography sx={{
          color: "#666666",
          fontSize: 13,
          mb: 3
        }}>
          Showing {category} suggestions for {goal}
        </Typography>

        {/* MEAL CARDS */}
        <Box sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)"
          },
          gap: 3
        }}>
          {meals.map((meal, index) => (
            <Card
              key={index}
              sx={{
                background: "#ffffff",
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                overflow: "hidden",
                transition: "0.3s",
                boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                "&:hover": {
                  transform: "translateY(-6px)",
                  borderColor: "#999999",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.09)"
                }
              }}
            >
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  height="190"
                  image={meal.image}
                  alt={meal.name}
                />

                <Chip
                  label={category}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "#111111",
                    color: "white",
                    borderRadius: 1
                  }}
                />
              </Box>

              <CardContent sx={{ p: 2.5 }}>
                <Typography sx={{
                  color: "#777777",
                  fontSize: 11,
                  mb: 1
                }}>
                  {meal.time}
                </Typography>

                <Typography sx={{
                  color: "#111111",
                  fontSize: 17,
                  fontWeight: "bold",
                  mb: 1.5
                }}>
                  {meal.name}
                </Typography>

                <Typography sx={{
                  color: "#666666",
                  fontSize: 12,
                  lineHeight: 1.7
                }}>
                  {meal.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* WATER TRACKER */}
      <Box sx={{
        py: 8,
        px: 2,
        background: "#f5f5f5",
        textAlign: "center"
      }}>
        <Typography sx={{
          color: "#777777",
          fontSize: 11,
          letterSpacing: 2,
          fontWeight: "bold"
        }}>
          STAY HYDRATED
        </Typography>

        <Typography sx={{
          fontSize: 32,
          fontWeight: "bold",
          my: 2,
          color: "#111111"
        }}>
          Water Intake Tracker
        </Typography>

        <Typography sx={{
          color: "#666666",
          fontSize: 13
        }}>
          Track your daily water intake. Your target is 2.5 litres.
        </Typography>

        {/* WATER COUNT */}
        <Typography sx={{
          fontSize: 45,
          fontWeight: "bold",
          color: "#111111",
          mt: 3
        }}>
          {(water * 0.25).toFixed(2)} L

          <Box component="span" sx={{
            fontSize: 16,
            color: "#666666",
            fontWeight: "normal"
          }}>
            {" "}/ 2.5 L
          </Box>
        </Typography>

        {/* WATER GLASSES */}
        <Box sx={{
          display: "flex",
          justifyContent: "center",
          gap: 1.5,
          flexWrap: "wrap",
          mt: 3
        }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((glass) => (
            <Box
              key={glass}
              sx={{
                width: 48,
                height: 55,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #cccccc",
                borderRadius: 1,
                fontSize: 23,
                opacity: water >= glass ? 1 : 0.3,
                background: water >= glass ? "#e5e5e5" : "transparent",
                borderColor: water >= glass ? "#555555" : "#cccccc"
              }}
            >
              💧
            </Box>
          ))}
        </Box>

        <Typography sx={{
          color: "#666666",
          fontSize: 12,
          mt: 2
        }}>
          {water} / 10 glasses · 250 ml per glass
        </Typography>

        {/* WATER BUTTONS */}
        <Box sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 3
        }}>
          <Button
            onClick={removeWater}
            disabled={water === 0}
            variant="outlined"
            sx={{
              borderColor: "#999999",
              color: "#222222",
              "&:hover": {
                background: "#eeeeee",
                borderColor: "#555555"
              }
            }}
          >
            − Remove
          </Button>

          <Button
            onClick={addWater}
            disabled={water === 10}
            variant="contained"
            sx={{
              background: "#111111",
              color: "white",
              "&:hover": {
                background: "#333333"
              }
            }}
          >
            + Add Glass
          </Button>
        </Box>

        {water === 10 && (
          <Typography sx={{
            color: "#333333",
            fontSize: 13,
            mt: 3
          }}>
            Great! You completed your 2.5 litres water goal! 🎉
          </Typography>
        )}
      </Box>

      {/* NUTRITION TIPS */}
      <Box sx={{
        py: 8,
        px: { xs: 2, md: "7%" },
        textAlign: "center"
      }}>
        <Typography sx={{
          color: "#777777",
          fontSize: 11,
          letterSpacing: 2,
          fontWeight: "bold"
        }}>
          HEALTHY HABITS
        </Typography>

        <Typography sx={{
          fontSize: 32,
          fontWeight: "bold",
          my: 2,
          color: "#111111"
        }}>
          Nutrition Tips
        </Typography>

        <Box sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)"
          },
          gap: 2,
          mt: 5
        }}>
          {[
            {
              icon: "🥦",
              title: "Eat Vegetables",
              description: "Include different vegetables in your daily meals."
            },
            {
              icon: "🍎",
              title: "Choose Fresh Fruits",
              description: "Add fresh fruits as a healthy snack option."
            },
            {
              icon: "🥚",
              title: "Include Protein",
              description: "Include suitable protein sources in your meals."
            },
            {
              icon: "💧",
              title: "Drink Water",
              description: "Drink water regularly throughout the day."
            }
          ].map((tip, index) => (
            <Box
              key={index}
              sx={{
                p: 3,
                background: "#ffffff",
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  borderColor: "#999999",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.06)"
                }
              }}
            >
              <Typography sx={{ fontSize: 35, mb: 2 }}>
                {tip.icon}
              </Typography>

              <Typography sx={{
                fontSize: 16,
                fontWeight: "bold",
                mb: 1.5,
                color: "#111111"
              }}>
                {tip.title}
              </Typography>

              <Typography sx={{
                color: "#666666",
                fontSize: 12,
                lineHeight: 1.7
              }}>
                {tip.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

     
    </Box>
  );
}

export default Nutrition;
