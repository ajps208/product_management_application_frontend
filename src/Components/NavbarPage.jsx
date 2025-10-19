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

export default function NavBar() {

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



  return (
     <Box
        sx={{
          bgcolor: '#0d5478',
          py: 1.5,
          px: 3,
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <TextField
              placeholder="Search any things"
              variant="outlined"
              size="small"
              sx={{
                flex: 1,
                maxWidth: 450,
                bgcolor: 'white',
                borderRadius: 25,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 25,
                  paddingRight: 0,
                  '& fieldset': {
                    border: 'none',
                  },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Button
                      variant="contained"
                      sx={{
                        bgcolor: '#e8a836',
                        borderRadius: 25,
                        px: 4,
                        py: 1,
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                          bgcolor: '#d09730',
                        },
                      }}
                    >
                      Search
                    </Button>
                  </InputAdornment>
                ),
              }}
            />
            <Box sx={{ ml: 'auto', display: 'flex', gap: 3, alignItems: 'center' }}>
              <IconButton
                sx={{ color: 'white', position: 'relative' }}
                onClick={() => setDrawerOpen(true)}
              >
                <Badge badgeContent={wishlistItems.length} color="warning">
                  <Favorite />
                </Badge>
              </IconButton>
              <Link
                href="#"
                sx={{
                  color: 'white',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Sign in
              </Link>
              <IconButton sx={{ color: 'white', position: 'relative' }}>
                <Badge badgeContent={1} color="warning">
                  <ShoppingCart />
                </Badge>
                <Typography sx={{ ml: 1, color: 'white', fontSize: 14 }}>Cart</Typography>
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>
  );
}
