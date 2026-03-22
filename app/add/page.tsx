"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useTodos } from "../context/TodoContext";

export default function AddPage() {
  const router = useRouter();
  const { addTodo } = useTodos();
  const [taskText, setTaskText] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!taskText.trim()) {
      setError("Please enter a task name.");
      return;
    }
    addTodo(taskText.trim());
    router.push("/");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f0f4f8", pt: 8 }}>
      <Container maxWidth="sm">
        {/* Back button */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push("/")}
          sx={{ mb: 2 }}
        >
          Back to List
        </Button>

        {/* Form card */}
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Add a New Task
          </Typography>

          <Typography color="text.secondary" mb={3}>
            Type your task below and click &quot;Add Task&quot;.
          </Typography>

          {/* Task input */}
          <TextField
            fullWidth
            label="Task name"
            placeholder="e.g. Buy groceries"
            value={taskText}
            onChange={(e) => {
              setTaskText(e.target.value);
              setError(""); // clear error when user types
            }}
            error={!!error}
            helperText={error}
            sx={{ mb: 3 }}
          />

          {/* Submit button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleAdd}
          >
            Add Task
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
