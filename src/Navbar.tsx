import { AppBar, Toolbar, Typography, IconButton, Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useContext } from "react";
import { CartContext } from "./context/CartContext";
import { useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <AppBar position="sticky">
      <Toolbar>

        <HomeIcon onClick={() => navigate("/")}/>
       <Typography
  variant="h6"
  sx={{
    flexGrow: 1,
    overflow: "hidden",
    whiteSpace: "nowrap",
    cursor: "pointer",
    position: "relative"
  }}
  onClick={() => navigate("/")}
>
  <span
    style={{
      display: "inline-block",
      paddingLeft: "100%",
      animation: "moveText 10s linear infinite"
    }}
  >
    Sembark Assignment
  </span>
</Typography>

        <IconButton color="inherit" onClick={() => navigate("/cart")}>
          <Badge badgeContent={cart.length} color="error">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;