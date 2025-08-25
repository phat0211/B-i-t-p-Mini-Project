import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProducts } from "../api/productsApi";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProducts().then((products) => {
      const found = products.find((p) => p.id === parseInt(id));
      setProduct(found);
    });
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} width={200} />
      <p><b>Price:</b> ${product.price}</p>
      <p><b>Category:</b> {product.category}</p>
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetail;
