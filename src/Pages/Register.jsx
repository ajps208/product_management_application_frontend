import React from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const AuthPage = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f4f5f7",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100vh",
          display: "flex",
        //   borderRadius: "20px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
          overflow: "hidden",
          backgroundColor: "#fff",
        }}
      >
        {/* LEFT PANEL */}
        <Box
          sx={{
            width: "40%",
            backgroundColor: "#0A3D62",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            textAlign: "center",
            p: 5,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 2,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Welcome Back!
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              lineHeight: 1.6,
              maxWidth: "250px",
              mb: 4,
              opacity: 0.9,
            }}
          >
            To keep connected with us please login with your personal info
          </Typography>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "30px",
              px: 5,
              py: 1,
              color: "#fff",
              borderColor: "#fff",
              fontWeight: 600,
              textTransform: "uppercase",
              fontSize: "13px",
              "&:hover": {
                backgroundColor: "#fff",
                color: "#0A3D62",
              },
            }}
          >
            Sign In
          </Button>
        </Box>

        {/* RIGHT PANEL */}
        <Box
          sx={{
            width: "60%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#fff",
            p: 5,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#F5B400",
              fontWeight: 700,
              mb: 4,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Create Account
          </Typography>

          <Box
            component="form"
            sx={{
              width: "100%",
              maxWidth: "320px",
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            <TextField
              placeholder="Name"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineIcon sx={{ color: "#aaa" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "4px",
                  backgroundColor: "#f8fbf8",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />

            <TextField
              placeholder="Email"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ color: "#aaa" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "4px",
                  backgroundColor: "#f8fbf8",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />

            <TextField
              placeholder="Password"
              type="password"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ color: "#aaa" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "4px",
                  backgroundColor: "#f8fbf8",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />

            <Button
              variant="contained"
              sx={{
                mt: 1,
                backgroundColor: "#F5B400",
                color: "#fff",
                borderRadius: "30px",
                fontWeight: 600,
                py: 1.3,
                fontSize: "13px",
                textTransform: "uppercase",
                "&:hover": {
                  backgroundColor: "#e0a000",
                },
              }}
            >
              Sign Up
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthPage;
