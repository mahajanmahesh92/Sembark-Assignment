import { useContext, useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Divider
} from "@mui/material";
import { CartContext } from "../context/CartContext";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price, 0);
  }, [cart]);

  return (
    <Box p={{ xs: 2, md: 3 }}>
      <Typography variant="h4" mb={3}>
        Shopping Cart
      </Typography>

      {cart.length === 0 && (
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          height="70vh"
          textAlign="center"
        >
          <ShoppingCartOutlinedIcon sx={{ fontSize: 100, color: "#ccc" }} />

          <Typography variant="h5" mt={2}>
            Your Cart is Empty 🛒
          </Typography>

          <Typography color="text.secondary" mt={1}>
            Looks like you haven't added anything yet
          </Typography>

          <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate("/")}>
            Shop Now
          </Button>
        </Box>
      )}

      {cart.length > 0 && (
        <Box
          display="flex"
          flexDirection={{ xs: "column", md: "row" }} // 🔥 responsive
          gap={3}
        >
          <Box flex={2}>
            {cart.map((item: any) => (
              <Card
                key={item.id}
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" }, // 🔥 mobile fix
                  mb: 2,
                  p: 2,
                  alignItems: "center",
                   "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: 5
                                }
                }}
              >
                <CardMedia
                  component="img"
                  image={item?.image}
                  alt={item.title}
                  sx={{
                    width: { xs: "100%", sm: 120 },
                    height: { xs: 200, sm: 120 },
                    objectFit: "contain"
                  }}
                />

                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography color="green">₹ {item.price}</Typography>

                  <Button
                    color="error"
                    sx={{ mt: 1 }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box flex={1}>
            <Card sx={{ p: 2 , "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: 5
                                }}} >
              <Typography variant="h6" gutterBottom>
                Price Details
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Items ({cart.length})</Typography>
                <Typography>₹ {totalPrice}</Typography>
              </Box>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Delivery</Typography>
                <Typography color="green">Free</Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box display="flex" justifyContent="space-between">
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6">₹ {totalPrice}</Typography>
              </Box>

              
            </Card>
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default Cart;