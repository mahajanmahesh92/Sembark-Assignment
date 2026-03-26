import { useEffect, useState } from "react";
import { fetchProducts } from "../api";
import {
    Grid, Card, CardContent, Button, Typography, CircularProgress, Box, Select,
    MenuItem,
    FormControl
} from "@mui/material";
import { useNavigate } from "react-router-dom";
type ProductType = {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    category: string
};
export default function Home() {
    const [product, setProduct] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState("");
    console.log(error)

    useEffect(() => {
        setLoading(true);
        fetchProducts()
            .then((data) => setProduct(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" mt={5}>
                <CircularProgress />
            </Box>
        );
    }
    if (error) {
        return (
            <p style={{ color: 'red' }}>{error || 'Something Went Wrong '}</p>
        );
    }

    const uniqueCategories = [...new Set(product?.map((p) => p?.category))];
    const filteredProducts = selectedCategory
        ? product?.filter((p: any) => p.category === selectedCategory)
        : product;


    return (
        <>
            <Grid >
                <Grid display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={3}
                    flexWrap="wrap"
                    gap={2}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom textAlign={'center'} mt={5} ml={5}>
                        Product List
                    </Typography>
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                        <Select
                            value={selectedCategory}
                            displayEmpty
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <MenuItem value="">All Categories</MenuItem>

                            {uniqueCategories?.map((cat: any) => (
                                <MenuItem key={cat} value={cat}>
                                    {cat}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                {filteredProducts?.map((p) => (
                    <Grid container spacing={4} p={5} item xs={12} md={4} key={p?.id} display="flex">
                        <Card
                            sx={{

                                display: "flex",
                                flexDirection: "row",

                                "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: 5
                                }

                            }}
                        >
                            <img
                                src={p?.image}
                                alt={p?.category}
                                style={{
                                    width: "150px",
                                    height: "150px",
                                    objectFit: "contain",
                                    padding: "10px",
                                    margin: 10
                                }}
                            />


                            <CardContent
                                sx={{
                                    display: "flex",
                                    flexDirection: "column"
                                }}
                            >
                                <div>
                                    <h4>{p?.category}</h4>
                                    <p>{p?.description}</p>
                                    <Typography variant="h6" color="green" mt={1}>
                                        ₹ {p.price}
                                    </Typography>
                                </div>
                                <Button
                                    sx={{ px: 2, pb: 2, mt: 5 }}
                                    onClick={() => navigate("/product/" + p?.id)}
                                >
                                    View
                                </Button>

                            </CardContent>


                        </Card>

                    </Grid>
                ))}
            </Grid>
        </>
    )
}


