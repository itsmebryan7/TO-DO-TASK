"use client";

import { useRouter } from "next/navigation";
import { useTodos } from "./context/TodoContext";
import {
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

export default function Home() {
  const router = useRouter();
  const { todos } = useTodos();
  const { deleteTodo } = useTodos();
  const { duplicateTodo } = useTodos();
  const { toggleTodo } = useTodos();

  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f0f4f8", pt: 8 }}>
      <Container maxWidth="sm">
        {/* Title */}
        <Typography
          variant="h4"
          fontWeight={700}
          gutterBottom
          textAlign="center"
        >
          My To-Do List
        </Typography>

        {/* How many tasks are left */}
        <Typography color="text.secondary" textAlign="center" mb={3}>
          {todos.length === 0
            ? "No tasks yet."
            : remaining === 0
              ? "All tasks complete! 🎉"
              : `${remaining} task${remaining !== 1 ? "s" : ""} remaining`}
        </Typography>

        {/* Button to go to the Add page */}
        <Box textAlign="center" mb={3}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => router.push("/add")}
          >
            Add New Task
          </Button>
        </Box>

        {/* List of todos */}
        <Paper elevation={3} sx={{ borderRadius: 3 }}>
          {todos.length === 0 ? (
            <Box sx={{ p: 4, textAlign: "center" }}>
              <Typography color="text.secondary">
                Click &quot;Add New Task&quot; to get started!
              </Typography>
            </Box>
          ) : (
            <List disablePadding>
              {todos.map((todo, index) => (
                <Box key={todo.id}>
                  <ListItem
                    secondaryAction={
                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          alignItems: "center",
                        }}
                      >
                        <Button
                          variant="outlined"
                          color="primary"
                          size="small"
                          onClick={() => router.push(`/edit/${todo.id}`)}
                        >
                          Update Task
                        </Button>
                        <Button
                          onClick={() => {
                            duplicateTodo(todo.id);
                          }}
                          variant="outlined"
                          size="small"
                        >
                          Duplicate Task
                        </Button>
                        <IconButton
                          onClick={() => {
                            deleteTodo(todo.id);
                          }}
                          color="error"
                          size="small"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    }
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Checkbox
                        onClick={() => {
                          toggleTodo(todo.id);
                        }}
                        checked={todo.completed}
                        color="primary"
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={todo.text}
                      slotProps={{
                        primary: {
                          sx: {
                            textDecoration: todo.completed
                              ? "line-through"
                              : "none",
                            color: todo.completed
                              ? "text.disabled"
                              : "text.primary",
                          },
                        },
                      }}
                    />
                  </ListItem>
                  {index < todos.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
