import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Breadcrumbs,
  Link,
  MenuItem,
  Select,
  FormControl,
  Checkbox,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Pagination,
  Rating,
  Modal,
  Grid,
} from "@mui/material";
import {
  Search as SearchIcon,
  FavoriteBorder,
  ShoppingCart,
  ChevronRight,
  ExpandMore,
  ExpandLess,
  Add as AddIcon,
  Remove as RemoveIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import NavBar from "../Components/NavbarPage";
import { AddProductModal } from "../Components/AddProductModal";
import { CategoryModal } from "../Components/CategoryModal";
import { SubCategoryModal } from "../Components/SubCategoryModal";

export default function Home() {
  const [laptopOpen, setLaptopOpen] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openModalProduct, setOpenModalProduct] = useState(false);
  const [openModalCategory, setOpenModalCategory] = useState(false);
  const [openModalSubCategory, setOpenModalSubCategory] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [variants, setVariants] = useState([
    { ram: "4 GB", price: "529.99", qty: 1 },
    { ram: "8 GB", price: "929.99", qty: 3 },
  ]);
  const [uploadedImages, setUploadedImages] = useState([
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=150&h=150&fit=crop",
  ]);

  const handleQuantityChange = (index, delta) => {
    setVariants((prev) =>
      prev.map((v, i) =>
        i === index ? { ...v, qty: Math.max(1, v.qty + delta) } : v
      )
    );
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImages((prev) => [...prev, event.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const products = Array(6).fill({
    name: "HP AMD Ryzen 3",
    price: 529.99,
    rating: 0,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop",
  });

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      {/* Header */}
      <NavBar></NavBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ mt: 2 }}>
        {/* Breadcrumb and Action Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Breadcrumbs separator={<ChevronRight sx={{ fontSize: 18 }} />}>
            <Link
              href="#"
              underline="none"
              sx={{ color: "#0B5278", fontSize: 14, fontWeight: 500 }}
            >
              Home
            </Link>
          </Breadcrumbs>

          <Box sx={{ display: "flex", gap: 1 }}>
            {["Add category", "Add sub category", "Add product"].map(
              (text, i) => (
                <Button
                  key={i}
                  variant="contained"
                  onClick={() =>
                    (text === "Add product" && setOpenModalProduct(true)) ||
                    (text === "Add category" && setOpenModalCategory(true)) ||
                    (text === "Add sub category" &&
                      setOpenModalSubCategory(true))
                  }
                  sx={{
                    bgcolor: "#F5A623",
                    color: "white",
                    textTransform: "none",
                    px: 2,
                    py: 0.8,
                    fontSize: 13,
                    fontWeight: 500,
                    borderRadius: "6px",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#E09612" },
                  }}
                >
                  {text}
                </Button>
              )
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          {/* Sidebar */}
          <Box sx={{ width: 240, flexShrink: 0 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, mb: 1.5, fontSize: 16 }}
            >
              Categories
            </Typography>

            <List sx={{ p: 0 }}>
              <ListItem button sx={{ px: 0, py: 1 }}>
                <ListItemText
                  primary="All categories"
                  sx={{ "& .MuiTypography-root": { fontSize: 13 } }}
                />
              </ListItem>

              <ListItem
                button
                onClick={() => setLaptopOpen(!laptopOpen)}
                sx={{ px: 0, py: 1 }}
              >
                <ListItemText
                  primary="Laptop"
                  sx={{
                    "& .MuiTypography-root": { fontSize: 13, fontWeight: 500 },
                  }}
                />
                {laptopOpen ? <ExpandLess /> : <ExpandMore />}
              </ListItem>

              <Collapse in={laptopOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding sx={{ pl: 2 }}>
                  {["Hp", "Dell"].map((brand, i) => (
                    <ListItem key={i} sx={{ py: 0.5, px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 30 }}>
                        <Checkbox
                          checked={brand === "Hp"}
                          sx={{
                            color: "#aaa",
                            "&.Mui-checked": { color: "#555" },
                            "& .MuiSvgIcon-root": { fontSize: 18 },
                          }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        primary={brand}
                        sx={{ "& .MuiTypography-root": { fontSize: 12 } }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Collapse>

              {["Tablet", "Headphones"].map((cat, i) => (
                <ListItem key={i} button sx={{ px: 0, py: 1 }}>
                  <ListItemText
                    primary={cat}
                    sx={{ "& .MuiTypography-root": { fontSize: 13 } }}
                  />
                  <ChevronRight sx={{ fontSize: 18 }} />
                </ListItem>
              ))}
            </List>
          </Box>

          {/* Products Grid */}
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 2,
                mb: 2,
              }}
            >
              {products.map((product, index) => (
                <Card
                  key={index}
                  sx={{
                    borderRadius: "8px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                    transition: "all 0.2s",
                    "&:hover": {
                      boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <Box sx={{ position: "relative", p: 2, pb: 1 }}>
                    <IconButton
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        bgcolor: "rgba(255,255,255,0.9)",
                        "&:hover": { bgcolor: "white" },
                      }}
                    >
                      <FavoriteBorder sx={{ color: "#0B5278", fontSize: 18 }} />
                    </IconButton>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: 120,
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={product.image}
                        alt={product.name}
                        sx={{
                          width: "90%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </Box>
                  </Box>
                  <CardContent sx={{ pt: 0.5, pb: 2, px: 2 }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                        mb: 0.5,
                        color: "#0B5278",
                      }}
                    >
                      {product.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 15,
                        mb: 1,
                        color: "#333",
                      }}
                    >
                      ${product.price}
                    </Typography>
                    <Rating value={product.rating} readOnly size="small" />
                  </CardContent>
                </Card>
              ))}
            </Box>

            {/* Pagination */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 2,
              }}
            >
              <Typography sx={{ fontSize: 12, color: "#666" }}>
                10 of 456 items
              </Typography>

              <Pagination
                count={10}
                page={1}
                shape="rounded"
                sx={{
                  "& .MuiPaginationItem-root": {
                    fontSize: 12,
                    fontWeight: 500,
                    minWidth: 28,
                    height: 28,
                  },
                  "& .Mui-selected": {
                    bgcolor: "#F5A623 !important",
                    color: "white",
                    "&:hover": { bgcolor: "#E09612 !important" },
                  },
                }}
              />

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography sx={{ fontSize: 12, color: "#666" }}>
                  Show
                </Typography>
                <FormControl size="small">
                  <Select
                    value={rowsPerPage}
                    onChange={(e) => setRowsPerPage(e.target.value)}
                    sx={{
                      fontSize: 12,
                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "1px solid #ddd",
                      },
                    }}
                  >
                    <MenuItem value={10}>10 rows</MenuItem>
                    <MenuItem value={20}>20 rows</MenuItem>
                    <MenuItem value={50}>50 rows</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Add Product Modal */}
      <AddProductModal></AddProductModal>

      {/* Add category modal */}
      <CategoryModal></CategoryModal>
      {/* Add sUB category modal */}
      <SubCategoryModal></SubCategoryModal>
    </Box>
  );
}
