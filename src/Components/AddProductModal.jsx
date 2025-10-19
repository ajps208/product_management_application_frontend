import { Box, Button, Grid, IconButton, MenuItem, Modal, Select, TextField, Typography } from '@mui/material';
import {
  Search as SearchIcon,
 
  Add as AddIcon,
  Remove as RemoveIcon,
  Close as CloseIcon,
} from "@mui/icons-material";

export const AddProductModal = ({openModalProduct, setOpenModalProduct,variants=[],uploadedImages=[],setVariants, handleImageUpload }) => {
  return (
     <Modal
        open={openModalProduct}
        onClose={() => setOpenModalProduct(false)}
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
            maxWidth: 860,
            maxHeight: "90vh",
            overflow: "auto",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            px: 4,
            // py: 2,
            position: "relative",
          }}
        >
          <Typography
            sx={{
              fontSize: 24,
              fontWeight: 600,
              textAlign: "center",
              mt: 1,
              mb: 2,
              color: "#333",
            }}
          >
            Add Product
          </Typography>

          {/* Common label width variable for consistent alignment */}
          {/* Title */}
          <Box sx={{ mb: 1 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item sx={{ width: 180 }}>
                <Typography
                  sx={{ fontSize: 15, color: "#999", fontWeight: 400 }}
                >
                  Title :
                </Typography>
              </Grid>
              <Grid item xs>
                <TextField
                  fullWidth
                  defaultValue="HP AMD Ryzen 3"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": { borderColor: "#ddd" },
                      height: "36px",
                    },
                    "& .MuiInputBase-input": {
                      padding: "6px 10px",
                      fontSize: "14px",
                    },
                  }}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Variants */}
          <Box sx={{ mb: 2 }}>
            <Grid container spacing={2} alignItems="flex-start">
              <Grid item sx={{ width: 180 }}>
                <Typography
                  sx={{ fontSize: 15, color: "#999", fontWeight: 400, mt: 1 }}
                >
                  Variants :
                </Typography>
              </Grid>
              <Grid item xs>
                {variants.map((variant, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      gap: 1.5,
                      mb: 2,
                      alignItems: "center",
                    }}
                  >
                    {/* RAM */}
                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#999", mb: 0.5 }}>
                        Ram:
                      </Typography>
                      <TextField
                        value={variant.ram}
                        onChange={(e) => {
                          setVariants((prev) =>
                            prev.map((v, i) =>
                              i === index ? { ...v, ram: e.target.value } : v
                            )
                          );
                        }}
                        size="small"
                        sx={{
                          width: 150,
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "8px",
                            "& fieldset": { borderColor: "#ddd" },
                            height: "36px",
                          },
                          "& .MuiInputBase-input": {
                            padding: "6px 10px",
                            fontSize: "14px",
                          },
                        }}
                      />
                    </Box>

                    {/* Price */}
                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#999", mb: 0.5 }}>
                        Price:
                      </Typography>
                      <TextField
                        value={`$ ${variant.price}`}
                        onChange={(e) => {
                          setVariants((prev) =>
                            prev.map((v, i) =>
                              i === index
                                ? {
                                    ...v,
                                    price: e.target.value.replace("$ ", ""),
                                  }
                                : v
                            )
                          );
                        }}
                        size="small"
                        sx={{
                          width: 150,
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "8px",
                            "& fieldset": { borderColor: "#ddd" },
                            height: "36px",
                          },
                          "& .MuiInputBase-input": {
                            padding: "6px 10px",
                            fontSize: "14px",
                          },
                        }}
                      />
                    </Box>

                    {/* QTY */}
                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#999", mb: 0.5 }}>
                        QTY:
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          border: "1px solid #ddd",
                          borderRadius: "8px",
                          height: 36,
                          width: 150,
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(index, -1)}
                          sx={{ px: 1 }}
                        >
                          <RemoveIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <Typography
                          sx={{
                            flex: 1,
                            textAlign: "center",
                            fontSize: 14,
                            fontWeight: 500,
                          }}
                        >
                          {variant.qty}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(index, 1)}
                          sx={{ px: 1 }}
                        >
                          <AddIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                ))}

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#424242",
                    color: "white",
                    textTransform: "none",
                    borderRadius: "8px",
                    px: 2.5,
                    py: 1,
                    fontSize: 13,
                    fontWeight: 500,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#333" },
                  }}
                  onClick={() =>
                    setVariants([...variants, { ram: "", price: "", qty: 1 }])
                  }
                >
                  Add variants
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Sub category */}
          <Box sx={{ mb: 2 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item sx={{ width: 180 }}>
                <Typography
                  sx={{ fontSize: 15, color: "#999", fontWeight: 400 }}
                >
                  Sub category :
                </Typography>
              </Grid>
              <Grid item xs>
                <Select
                  fullWidth
                  defaultValue="HP"
                  sx={{
                    width: 500,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": { borderColor: "#ddd" },
                      height: "36px",
                    },
                    "& .MuiInputBase-input": {
                      padding: "6px 10px",
                      fontSize: "14px",
                    },
                  }}
                >
                  <MenuItem value="HP">HP</MenuItem>
                  <MenuItem value="Dell">Dell</MenuItem>
                  <MenuItem value="Lenovo">Lenovo</MenuItem>
                </Select>
              </Grid>
            </Grid>
          </Box>

          {/* Description */}
          <Box sx={{ mb: 2 }}>
            <Grid container spacing={2}>
              <Grid item sx={{ width: 180 }}>
                <Typography
                  sx={{ fontSize: 15, color: "#999", fontWeight: 400 }}
                >
                  Description :
                </Typography>
              </Grid>
              <Grid item xs>
                <TextField
                  fullWidth
                  multiline
                  rows={1}
                  defaultValue="The Ryzen 7 is a more high-end processor that compares to the Int..."
                  variant="outlined"
                  sx={{
                    width: 500,

                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": { borderColor: "#ddd" },
                      height: "36px",
                    },
                    "& .MuiInputBase-input": {
                      padding: "6px 10px",
                      fontSize: "14px",
                    },
                  }}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Upload image */}
          <Box sx={{ mb: 2 }}>
            <Grid container spacing={2}>
              <Grid item sx={{ width: 180 }}>
                <Typography
                  sx={{ fontSize: 15, color: "#999", fontWeight: 400 }}
                >
                  Upload image:
                </Typography>
              </Grid>
              <Grid item xs>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  {uploadedImages.map((img, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: 100,
                        height: 100,
                        border: "2px solid #ddd",
                        borderRadius: "8px",
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <img
                        src={img}
                        alt={`Product ${index + 1}`}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                  ))}

                  <Box
                    component="label"
                    sx={{
                      width: 100,
                      height: 100,
                      border: "2px dashed #ddd",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      "&:hover": { borderColor: "#aaa" },
                    }}
                  >
                    <input
                      type="file"
                      hidden
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    <AddIcon sx={{ fontSize: 40, color: "#ccc" }} />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Action Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 1,
              mb: 2,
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
                py: 1.2,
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
              onClick={() => setOpenModalProduct(false)}
              sx={{
                height: "34px",
                color: "#666",
                borderColor: "#ddd",
                textTransform: "none",
                borderRadius: "8px",
                px: 4,
                py: 1.2,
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
  )
}
