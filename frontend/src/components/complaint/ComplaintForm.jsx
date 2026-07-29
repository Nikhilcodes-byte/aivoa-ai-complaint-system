import {
  Box,
  Button,
  Divider,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const priorities = ["Low", "Medium", "High", "Critical"];
const channels = ["Email", "Phone", "Website", "PDF Upload"];
const products = [
  "Savings Account",
  "Credit Card",
  "Personal Loan",
  "Insurance",
];

export default function ComplaintForm() {
  return (
    <Box>

      {/* Header */}

      <Typography variant="h5" fontWeight={700}>
        Complaint Intake Form
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Review AI extracted information before submission.
      </Typography>

      {/* Customer */}

      <Typography fontWeight={700} mb={2}>
        Customer Details
      </Typography>

      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Customer Name"
            placeholder="Enter customer name"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Email"
            placeholder="abc@email.com"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Phone Number"
            placeholder="+91XXXXXXXXXX"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            label="Complaint Channel"
            defaultValue="Email"
          >
            {channels.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 4 }} />

      {/* Product */}

      <Typography fontWeight={700} mb={2}>
        Product Information
      </Typography>

      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            label="Product"
            defaultValue="Savings Account"
          >
            {products.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Account Number"
          />
        </Grid>
      </Grid>

      <Divider sx={{ mb: 4 }} />

      {/* Complaint */}

      <Typography fontWeight={700} mb={2}>
        Complaint Details
      </Typography>

      <Grid container spacing={2} mb={4}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Complaint Summary"
            multiline
            rows={2}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Detailed Description"
            multiline
            rows={6}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Date of Incident"
            type="date"
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            label="Priority"
            defaultValue="Medium"
          >
            {priorities.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 4 }} />

      {/* AI Assessment */}

      <Typography fontWeight={700} mb={2}>
        AI Assessment
      </Typography>

      <Grid container spacing={2} mb={4}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Risk Assessment"
            multiline
            rows={3}
            placeholder="AI generated risk assessment..."
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Recommended Action"
            multiline
            rows={3}
            placeholder="AI recommendation..."
          />
        </Grid>
      </Grid>

      <Divider sx={{ mb: 4 }} />

      {/* Buttons */}

      <Stack
        direction="row"
        spacing={2}
        justifyContent="flex-end"
      >
        <Button
          variant="outlined"
          color="inherit"
        >
          Reset
        </Button>

        <Button
          variant="contained"
          sx={{
            bgcolor: "#2563EB",
            textTransform: "none",
            px: 4,
          }}
        >
          Save Complaint
        </Button>
      </Stack>

    </Box>
  );
}