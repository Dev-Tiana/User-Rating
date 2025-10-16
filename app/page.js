"use client";
import { useState } from "react";
import RatingCard from "../components/RatingCard";
import ThankYouCard from "../components/ThankYouCard";
import { Box } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [rating, setRating] = useState(null);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <AnimatePresence mode="wait">
        {!rating ? (
          <motion.div
            key="rating"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <RatingCard onSubmit={setRating} />
          </motion.div>
        ) : (
          <motion.div
            key="thankyou"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            <ThankYouCard rating={rating} onReset={() => setRating(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
