import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  TextField,
  Breadcrumbs,
  Link,
  Drawer,
  Rating,
  Badge,
  InputAdornment,
} from "@mui/material";
import {
  Favorite,
  FavoriteBorder,
  ShoppingCart,
  Search,
  Close,
  ChevronRight,
} from "@mui/icons-material";
import NavBar from "../Components/NavbarPage";

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedRam, setSelectedRam] = useState("4 GB");
  const [isFavorited, setIsFavorited] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "HP AMD Ryzen 3",
      price: 529.99,
      image: "/api/placeholder/80/80",
    },
    {
      id: 2,
      name: "HP AMD Ryzen 3",
      price: 529.99,
      image: "/api/placeholder/80/80",
    },
  ]);

  const handleQuantityChange = (delta) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  return (
    <Box sx={{ height: "100vh", bgcolor: "#f5f5f5" }}>
      {/* Header */}
    
      <NavBar></NavBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs separator="›" sx={{ mb: 4 }}>
          <Link
            href="#"
            sx={{
              color: "#666",
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Home
          </Link>
          <Link
            href="#"
            sx={{
              color: "#666",
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Product details
          </Link>
        </Breadcrumbs>

        {/* Product Section */}
        <Box sx={{ display: "flex", gap: 4 }}>
          {/* Left Side - Images */}
          <Box sx={{ flex: "0 0 48%" }}>
            <Box
              sx={{
                bgcolor: "white",
                borderRadius: 2,
                p: 4,
                mb: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #e0e0e0",
                minHeight: 360,
              }}
            >
              <img
                src="/api/placeholder/350/280"
                alt="HP AMD Ryzen 3"
                style={{ maxWidth: "100%", height: "auto" }}
              />
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              {[1, 2].map((item) => (
                <Box
                  key={item}
                  sx={{
                    bgcolor: "white",
                    borderRadius: 2,
                    minHeight: 100,
                    p: 2,
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #e0e0e0",
                    cursor: "pointer",
                    "&:hover": {
                      borderColor: "#0d5478",
                    },
                  }}
                >
                  <img
                    src="/api/placeholder/120/95"
                    alt={`Thumbnail ${item}`}
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Side - Product Info */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 600,
                color: "#0d5478",
                mb: 1,
              }}
            >
              HP AMD Ryzen 3
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#333",
                mb: 2,
              }}
            >
              $529.99
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography sx={{ fontWeight: 600, color: "#333" }}>
                Availability:
              </Typography>
              <Typography sx={{ color: "#4caf50", fontWeight: 600 }}>
                ✓ In stock
              </Typography>
            </Box>

            <Typography sx={{ color: "#666", mb: 3, fontSize: 14 }}>
              Hurry up! only 34 product left in stock!
            </Typography>

            <Box sx={{ borderTop: "1px solid #e0e0e0", pt: 2 }}>
              {/* RAM Selection */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    mb: 1.5,
                  }}
                >
                  <Typography
                    sx={{ fontWeight: 600, color: "#333", minWidth: 80 }}
                  >
                    Ram:
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1.5 }}>
                    {["4 GB", "8 GB", "16 GB"].map((ram) => (
                      <Button
                        key={ram}
                        variant={selectedRam === ram ? "contained" : "outlined"}
                        onClick={() => setSelectedRam(ram)}
                        sx={{
                          minWidth: 75,
                          py: 0.75,
                          textTransform: "none",
                          fontWeight: 500,
                          borderColor: selectedRam === ram ? "#0d5478" : "#ccc",
                          color: selectedRam === ram ? "white" : "#666",
                          bgcolor:
                            selectedRam === ram ? "#0d5478" : "transparent",
                          "&:hover": {
                            bgcolor:
                              selectedRam === ram ? "#0a4360" : "#f5f5f5",
                            borderColor: "#0d5478",
                          },
                        }}
                      >
                        {ram}
                      </Button>
                    ))}
                  </Box>
                </Box>
              </Box>

              {/* Quantity */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography
                    sx={{ fontWeight: 600, color: "#333", minWidth: 80 }}
                  >
                    Quantity :
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      border: "1px solid #ccc",
                      borderRadius: 1,
                    }}
                  >
                    <IconButton
                      onClick={() => handleQuantityChange(-1)}
                      sx={{ px: 2, borderRadius: 0 }}
                    >
                      -
                    </IconButton>
                    <Typography
                      sx={{
                        px: 3,
                        minWidth: 40,
                        textAlign: "center",
                        fontWeight: 500,
                      }}
                    >
                      {quantity}
                    </Typography>
                    <IconButton
                      onClick={() => handleQuantityChange(1)}
                      sx={{ px: 2, borderRadius: 0 }}
                    >
                      +
                    </IconButton>
                  </Box>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: "#e8a836",
                    px: 5,
                    py: 1.5,
                    borderRadius: 25,
                    textTransform: "none",
                    fontSize: 16,
                    fontWeight: 600,
                    "&:hover": {
                      bgcolor: "#d09730",
                    },
                  }}
                >
                  Edit product
                </Button>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: "#e8a836",
                    px: 5,
                    py: 1.5,
                    borderRadius: 25,
                    textTransform: "none",
                    fontSize: 16,
                    fontWeight: 600,
                    "&:hover": {
                      bgcolor: "#d09730",
                    },
                  }}
                >
                  Buy it now
                </Button>
                <IconButton
                  onClick={() => setIsFavorited(!isFavorited)}
                  sx={{
                    bgcolor: "#f5f5f5",
                    "&:hover": {
                      bgcolor: "#e0e0e0",
                    },
                  }}
                >
                  {isFavorited ? (
                    <Favorite sx={{ color: "#e8a836" }} />
                  ) : (
                    <FavoriteBorder />
                  )}
                </IconButton>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Wishlist Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 400 },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <IconButton sx={{ mr: 2, bgcolor: "#f5f5f5" }}>
              <Favorite sx={{ color: "#0d5478" }} />
            </IconButton>
            <Typography variant="h6" sx={{ flex: 1, fontWeight: 600 }}>
              Items
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <ChevronRight />
            </IconButton>
          </Box>

          {wishlistItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                gap: 2,
                p: 2,
                mb: 2,
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: "#f5f5f5",
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ maxWidth: "100%", height: "auto" }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 600, mb: 1 }}>
                  {item.name}
                </Typography>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                  ${item.price}
                </Typography>
                <Rating value={0} size="small" readOnly />
              </Box>
              <IconButton
                onClick={() => removeFromWishlist(item.id)}
                sx={{
                  alignSelf: "flex-start",
                }}
              >
                <Close sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>
          ))}
        </Box>
      </Drawer>
    </Box>
  );
}
