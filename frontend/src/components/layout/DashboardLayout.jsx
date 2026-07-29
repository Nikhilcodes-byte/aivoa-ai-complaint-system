import {
  AppBar,
  Avatar,
  Box,
  Chip,
  Container,
  Grid,
  IconButton,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";

import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

import ComplaintForm from "../complaint/ComplaintForm";
import CopilotPanel from "../copilot/CopilotPanel";

export default function DashboardLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F5F7FB",
      }}
    >
      {/* ================= HEADER ================= */}

      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#fff",
          color: "#1F2937",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Left */}

          <Box display="flex" alignItems="center" gap={2}>
            <Avatar
              sx={{
                bgcolor: "#2563EB",
                width: 42,
                height: 42,
                fontWeight: 700,
              }}
            >
              A
            </Avatar>

            <Box>
              <Typography
                fontWeight={700}
                fontSize={20}
                color="#111827"
              >
                AI Complaint Copilot
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                AI Powered Customer Complaint Management
              </Typography>
            </Box>
          </Box>

          {/* Right */}

          <Box display="flex" alignItems="center" gap={2}>
            <Chip
              label="Pending Triage"
              color="warning"
              sx={{
                fontWeight: 600,
              }}
            />

            <IconButton>
              <NotificationsNoneOutlinedIcon />
            </IconButton>

            <Avatar
              sx={{
                bgcolor: "#E5E7EB",
                color: "#374151",
              }}
            >
              <AccountCircleOutlinedIcon />
            </Avatar>
          </Box>
        </Toolbar>
      </AppBar>

      {/* ================= BODY ================= */}

      <Container
          maxWidth="xl"
          sx={{
            py: 4,
          }}
>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 3,
          alignItems: "start",
        }}
  >
        {/* LEFT PANEL */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #E5E7EB",
          }}
    >
          <ComplaintForm />
        </Paper>

        {/* RIGHT PANEL */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #E5E7EB",
            position: "sticky",
            top: 24,
          }}
    >
          <CopilotPanel />
        </Paper>
      </Box>
    </Container>
    </Box>
  );
}