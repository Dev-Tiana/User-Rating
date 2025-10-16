"use client";
import { Box, Typography, Paper, Button } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import illustration from "../public/illustration-thank-you.svg"; 

export default function ThankYouCard({ rating, onReset }) {
  return (
    <Paper
      sx={{
        p: 4,
        borderRadius: 4,
        textAlign: "center",
        backgroundColor: "background.paper",
        width: 340,
      }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <Image src={illustration} alt="Thank you" width={150} height={100} />
      </motion.div>

      <Typography
        variant="subtitle2"
        sx={{
          backgroundColor: "#2c333a",
          color: "primary.main",
          borderRadius: "20px",
          display: "inline-block",
          px: 2,
          py: 0.5,
          mt: 3,
          mb: 2,
        }}
      >
        You selected {rating} out of 5
      </Typography>

      <Typography variant="h5" fontWeight="bold" sx={{ mb: 1 }}>
        Thank you!
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        We appreciate you taking the time to give a rating.  
        If you ever need more support, don’t hesitate to get in touch!
      </Typography>

      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          variant="outlined"
          color="primary"
          onClick={onReset}
          sx={{
            borderRadius: "20px",
            borderColor: "primary.main",
            color: "primary.main",
          }}
        >
          Rate Again
        </Button>
      </motion.div>
    </Paper>
  );
}
