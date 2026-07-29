import {
  Box,
  Button,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { useRef } from "react";
import api from "../../services/api";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import SendIcon from "@mui/icons-material/Send";

export default function CopilotPanel() {
    const fileInputRef = useRef(null);

    const handleChooseFile = () => {
      console.log("Button clicked");
      console.log(fileInputRef.current);

      if (fileInputRef.current) {
        fileInputRef.current.click();
      } else {
        console.log("fileInputRef is NULL");
      }
    };

    const handleUpload = async (event) => {
      const file = event.target.files[0];

      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await api.post("/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        console.log(res.data);
        alert("Upload Successful!");
      } catch (err) {
          console.error("Upload Error:", err);

          if (err.response) {
            console.log("Status:", err.response.status);
            console.log("Data:", err.response.data);
            alert(`Upload Failed: ${err.response.status}`);
          } else {
             alert(`Upload Failed: ${err.message}`);
          }
        }
    };
  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100%"
    >
      <Typography
        variant="h5"
        fontWeight={700}
        mb={3}
      >
        AI Copilot
      </Typography>

      {/* Upload */}

      <Paper
        variant="outlined"
        sx={{
          p: 3,
          borderStyle: "dashed",
          borderRadius: 3,
          textAlign: "center",
          mb: 3,
        }}
      >
        <UploadFileIcon
          sx={{
            fontSize: 45,
            color: "#2563EB",
            mb: 1,
          }}
        />

        <Typography fontWeight={600}>
          Upload Complaint
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          mb={2}
        >
          PDF / Email / Text
        </Typography>

        <Button
          variant="contained"
          fullWidth
          onClick={handleChooseFile}
        >
          Choose File
        </Button>

        <input
          type="file"
          hidden
          ref={fileInputRef}
          accept=".pdf,.txt"
          onChange={handleUpload}
        />
      </Paper>

      <Button
        fullWidth
        variant="outlined"
        startIcon={<ContentPasteIcon />}
        sx={{ mb: 3 }}
      >
        Paste Complaint Text
      </Button>

      <Divider sx={{ mb: 3 }} />

      {/* Progress */}

      <Typography
        fontWeight={600}
        mb={1}
      >
        AI Processing
      </Typography>

      <LinearProgress
        variant="determinate"
        value={60}
        sx={{
          height: 10,
          borderRadius: 5,
          mb: 3,
        }}
      />

      {/* Chat */}

      <Typography
        fontWeight={600}
        mb={2}
      >
        Copilot Assistant
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          p: 2,
          flexGrow: 1,
          overflow: "auto",
          bgcolor: "#FAFAFA",
        }}
      >
        <Typography
          color="text.secondary"
          fontSize={14}
        >
          👋 Hello! Upload a complaint document and I'll extract the
          customer details, classify the complaint, assess risk,
          and recommend the next action.
        </Typography>
      </Paper>

      <Stack
        direction="row"
        spacing={1}
        mt={2}
      >
        <TextField
          fullWidth
          placeholder="Ask AI..."
        />

        <Button
          variant="contained"
          sx={{
            minWidth: 60,
          }}
        >
          <SendIcon />
        </Button>
      </Stack>
    </Box>
  );
}