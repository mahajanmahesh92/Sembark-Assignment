import { useContext, useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
  CircularProgress,
  Snackbar,
  Alert
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { fetchProductById } from "../api";
import { CartContext } from "../context/CartContext";

type ParamsType = {
  id?: string;
};

type ProductType = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
};

const ProductDetail = () => {
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(false);

  
  const [added, setAdded] = useState(false);
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams<ParamsType>();
  const { addToCart ,cart} = useContext(CartContext);

  const isAdded = cart.some((item) => item.id === product?.id);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetchProductById(id)
      .then((data) => setProduct(data))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product);
    setAdded(true); 
    setOpen(true); 
  };

  
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return <p>No Product Found</p>;
  }

  return (
    <Box display="flex" justifyContent="center" mt={5}>
      <Card sx={{ maxWidth: 800, width: "100%", p: 2, "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: 5
                                } }}>
        
        <Button variant="outlined" onClick={() => navigate(-1)}>
          Back
        </Button>

        <CardMedia
          component="img"
          height="300"
          image={product.image}
          alt={product.title}
          sx={{ objectFit: "contain", mt: 2 }}
        />

        <CardContent>
          <Typography variant="h5" fontWeight="bold">
            {product.title}
          </Typography>

          <Typography variant="h6" color="green" mt={1}>
            ₹ {product.price}
          </Typography>

          <Typography mt={2}>
            {product.description}
          </Typography>

          <Box mt={3} display="flex" gap={2}>
            
            <Button
              variant="contained"
              color={added ? "success" : "primary"}
              onClick={handleAddToCart}
              disabled={added || isAdded}
            >
              {added || isAdded ? "Added" : "Add to Cart"}
            </Button>

            <Button variant="outlined" onClick={() => navigate("/cart")}>
              Go to Cart
            </Button>
            
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
      >
        <Alert severity="success" variant="filled">
          Product added to cart successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductDetail;