"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useTodos } from "@/app/context/TodoContext";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const { updateTodo, todos } = useTodos();

  const currentTodo = todos.find((t) => t.id === id);
  const [taskText, setTaskText] = useState(currentTodo?.text ?? "");
  const [error, setError] = useState("");

  const handleUpdate = () => {
    if (!taskText.trim()) {
      setError("Task name cannot be empty.");
      return;
    }
    updateTodo(id, taskText.trim());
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
            Update Task
          </Typography>

          <Typography color="text.secondary" mb={3}>
            Edit the task name below and click &quot;Save Changes&quot;.
          </Typography>

          {/* Task input — pre-filled with the current task text */}
          <TextField
            fullWidth
            label="Task name"
            value={taskText}
            onChange={(e) => {
              setTaskText(e.target.value);
              setError(""); // clear error when user types
            }}
            error={!!error}
            helperText={error}
            sx={{ mb: 3 }}
            onKeyDown={(e) => {
              if (e.code === "Enter") {
                handleUpdate();
              }
            }}
          />

          {/* Save button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleUpdate}
          >
            Save Changes
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
