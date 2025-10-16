"use client";
import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  useMediaQuery,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { useTheme } from "@mui/material/styles";
import { motion, AnimatePresence } from "framer-motion";

export default function RatingCard({ onSubmit }) {
  const [selected, setSelected] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const ratings = [1, 2, 3, 4, 5];
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSubmit = () => {
    if (!selected) {
      setShowWarning(true);
      return;
    }
    onSubmit(selected);
  };

  const handleSelect = (num) => {
    setSelected(num);
    setShowWarning(false);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: isMobile ? 3 : 4,
        borderRadius: 4,
        textAlign: "center",
        backgroundColor: "background.paper",
        width: isMobile ? 300 : 340,
      }}
    >
      {/* Interactive 5-Star Display */}
      <Stack
        direction="row"
        justifyContent="center"
        spacing={0.5}
        sx={{ mb: 2 }}
      >
        {ratings.map((num) => (
          <motion.div
            key={num}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSelect(num)}
          >
            <StarIcon
              sx={{
                fontSize: isMobile ? 26 : 30,
                cursor: "pointer",
                color: num <= selected ? "#fb7413" : "#4a5560",
                transition: "color 0.3s ease",
                "&:hover": { color: "#ffffff" },
              }}
            />
          </motion.div>
        ))}
      </Stack>

      <Typography variant="h5" fontWeight="bold" gutterBottom>
        How did we do?
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3, lineHeight: 1.6 }}
      >
        Please let us know how we did with your support request.  
        All feedback is appreciated to help us improve our offering!
      </Typography>

      {/* Numbered Rating Buttons */}
      <Stack
        direction="row"
        justifyContent="space-between"
        sx={{ mb: 2, gap: 1 }}
      >
        {ratings.map((num) => (
          <motion.div
            key={num}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              onClick={() => handleSelect(num)}
              variant="contained"
              sx={{
                backgroundColor:
                  selected === num ? "primary.main" : "#2c333a",
                color: selected === num ? "#fff" : "text.secondary",
                width: isMobile ? 42 : 48,
                height: isMobile ? 42 : 48,
                borderRadius: "50%",
                fontWeight: "bold",
                fontSize: "0.9rem",
                minWidth: 0,
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#fff",
                  color: "primary.main",
                },
              }}
            >
              {num}
            </Button>
          </motion.div>
        ))}
      </Stack>

      {/* Inline Warning */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <Typography
              variant="caption"
              color="error"
              sx={{ display: "block", mb: 1 }}
            >
              Please select a rating before submitting.
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit Button */}
      <motion.div whileTap={{ scale: 0.95 }}>
        <Button
          onClick={handleSubmit}
          fullWidth
          sx={{
            backgroundColor: "primary.main",
            color: "#fff",
            borderRadius: "25px",
            py: 1,
            fontWeight: "bold",
            fontSize: "0.9rem",
            "&:hover": { backgroundColor: "#fff", color: "primary.main" },
          }}
        >
          SUBMIT
        </Button>
      </motion.div>
    </Paper>
  );
}
