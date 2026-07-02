import React, { useState } from "react";
import customFetch from "../utilits/customFetch";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import LockIcon from "@mui/icons-material/Lock";
import { toast } from "react-toastify";
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  LinearProgress,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
  Fade,
} from "@mui/material";

const NewAdmin = ({ back, data }) => {
  const [condition, setCondition] = useState(null);
  const [type, setType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.target);
    const verify = Object.fromEntries(formData.entries());

    if (!verify.password) {
      toast.error("Password is required for verification.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await customFetch.post(
        `/auth/verify-password/${data?._id}`,
        verify
      );
      if (response.data.success) {
        toast.success("Password verified successfully!");
        setType(response.data.success);
        setCondition(null);
      } else {
        toast.error("Password verification failed!");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Verification failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!type) {
      setCondition("confirm");
      setIsLoading(false);
      return;
    }

    const formData = new FormData(e.target);
    const register = Object.fromEntries(formData.entries());

    try {
      const response = await customFetch.post("/auth/register", register);
      if (response.data.success) {
        toast.success("Admin registered successfully!");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        toast.error(response.data.message || "Registration failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Fade in timeout={300}>
      <Box
        sx={{
          maxWidth: 800,
          mx: "auto",
          p: { xs: 2, sm: 3 },
          transition: "all 0.3s ease",
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography variant="h5" color="primary.main" fontWeight="600">
            Register New Admin
          </Typography>
          <Button
            variant="outlined"
            color="inherit"
            onClick={back}
            sx={{
              textTransform: "none",
              borderColor: theme.palette.grey[400],
              "&:hover": {
                borderColor: theme.palette.grey[600],
              },
            }}
          >
            Cancel
          </Button>
        </Box>

        {/* Main Form */}
        <Card
          sx={{
            p: { xs: 2, sm: 3 },
            boxShadow: theme.shadows[1],
            border: `1px solid ${theme.palette.divider}`,
            "&:hover": {
              boxShadow: theme.shadows[3],
            },
            transition: "box-shadow 0.3s ease",
          }}
        >
          {isLoading && <LinearProgress color="primary" />}
          <form onSubmit={handleRegister}>
            <Box sx={{ display: "grid", gap: 3 }}>
              <TextField
                fullWidth
                required
                name="name"
                label="Admin Name"
                placeholder="Enter full name"
                variant="outlined"
                size="medium"
                InputProps={{
                  sx: { borderRadius: 1 },
                }}
              />

              <TextField
                fullWidth
                required
                name="email"
                label="Email Address"
                type="email"
                placeholder="example@domain.com"
                variant="outlined"
                size="medium"
                InputProps={{
                  sx: { borderRadius: 1 },
                }}
              />

              <TextField
                fullWidth
                required
                name="contact"
                label="Contact Number"
                placeholder="+1 (123) 456-7890"
                variant="outlined"
                size="medium"
                InputProps={{
                  sx: { borderRadius: 1 },
                }}
              />

              <TextField
                fullWidth
                required
                name="password"
                label="Create Password"
                type="password"
                placeholder="Minimum 8 characters"
                variant="outlined"
                size="medium"
                InputProps={{
                  sx: { borderRadius: 1 },
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 2,
                  mt: 2,
                  flexWrap: "wrap",
                }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={isLoading}
                  sx={{
                    textTransform: "none",
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                    borderRadius: 1,
                    minWidth: 180,
                  }}
                  endIcon={<DoneIcon />}
                >
                  {isLoading ? "Processing..." : "Register Admin"}
                </Button>
              </Box>
            </Box>
          </form>
        </Card>

        {/* Verification Dialog */}
        <Dialog
          open={condition === "confirm"}
          onClose={() => !isLoading && setCondition(false)}
          fullScreen={fullScreen}
          maxWidth="xs"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 2,
              overflow: "hidden",
            },
          }}
        >
          {isLoading && <LinearProgress color="primary" />}
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: theme.palette.grey[50],
              borderBottom: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography fontSize={20} fontWeight="600">
              Security Verification
            </Typography>
            <IconButton
              onClick={() => !isLoading && setCondition(false)}
              disabled={isLoading}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <form onSubmit={handleVerify}>
            <DialogContent sx={{ py: 3 }}>
              <Box sx={{ display: "grid", gap: 3 }}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  To register a new admin, we need to verify your identity.
                </Typography>

                <TextField
                  fullWidth
                  required
                  name="password"
                  label="Your Current Password"
                  type="password"
                  placeholder="Enter your password"
                  variant="outlined"
                  size="medium"
                  disabled={isLoading}
                  InputProps={{
                    sx: { borderRadius: 1 },
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </DialogContent>

            <DialogActions
              sx={{
                px: 3,
                py: 2,
                borderTop: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => setCondition(false)}
                disabled={isLoading}
                sx={{
                  borderRadius: 1,
                  textTransform: "none",
                  px: 3,
                }}
                startIcon={<CloseIcon />}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={isLoading}
                sx={{
                  borderRadius: 1,
                  textTransform: "none",
                  px: 3,
                }}
                startIcon={<DoneIcon />}
              >
                {isLoading ? "Verifying..." : "Verify"}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Box>
    </Fade>
  );
};

export default NewAdmin;
