import { Box, Button, Grid, IconButton, MenuItem, Modal, Select, TextField, Typography } from '@mui/material';


export const CategoryModal = ({ openModalCategory, setOpenModalCategory }) => {
  return (
    <Modal
      open={openModalCategory}
      onClose={() => setOpenModalCategory(false)}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          bgcolor: "white",
          borderRadius: "12px",
          width: "100%",
          maxWidth: 500,
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          py: 4,
          position: "relative",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: 22,
            fontWeight: 600,
            textAlign: "center",
            mb: 3,
            color: "#333",
          }}
        >
          Add Category
        </Typography>

        {/* Centered TextField */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Enter category name"
            variant="outlined"
            sx={{
              width: "80%",
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                "& fieldset": { borderColor: "#ddd" },
                height: "42px",
              },
              "& .MuiInputBase-input": {
                padding: "8px 12px",
                fontSize: "14px",
                textAlign: "center",
              },
            }}
          />
        </Box>

        {/* Action Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            mt: 2,
          }}
        >
          <Button
            variant="contained"
            sx={{
              height: "34px",
              bgcolor: "#F5A623",
              color: "white",
              textTransform: "none",
              borderRadius: "8px",
              px: 4,
              fontSize: 15,
              fontWeight: 500,
              boxShadow: "none",
              "&:hover": { bgcolor: "#E09612" },
            }}
          >
            ADD
          </Button>
          <Button
            variant="outlined"
            onClick={() => setOpenModalCategory(false)}
            sx={{
              height: "34px",
              color: "#666",
              borderColor: "#ddd",
              textTransform: "none",
              borderRadius: "8px",
              px: 4,
              fontSize: 15,
              fontWeight: 500,
              "&:hover": { borderColor: "#aaa", bgcolor: "transparent" },
            }}
          >
            DISCARD
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
