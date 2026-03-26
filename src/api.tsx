export const fetchProducts = async () => { const res = await fetch("https://fakestoreapi.com/products"); return res.json(); };

export const fetchProductById = async (id: string) => { const res = await fetch(`https://fakestoreapi.com/products/${id}`); return res.json(); };