import { HeartOutlined, StarOutlined } from '@ant-design/icons';
import { Badge, Button, Card } from 'antd';
import { useNavigate } from 'react-router-dom'; // Thêm import useNavigate
import { BASE_URL, api } from "../hooks/config"; // Import BASE_URL nếu cần
import { useCallback, useEffect, useState } from "react";

const ProductCard = ({ product }) => {
  const navigate = useNavigate(); // Khởi tạo navigate
  const [urlImage, setUrlImage] = useState("");

  const getUrlImage = useCallback(async fileName => {
    try {
      // Request image as blob data
      const response = await api.get(`${BASE_URL}/images/view/${fileName}`, {
        responseType: "blob", // Important: set responseType to 'blob'
      });

      // Create a blob URL from the response data
      const blobUrl = URL.createObjectURL(response.data);

      // Set the blob URL to state
      setUrlImage(blobUrl);
    } catch (error) {
      // Set a fallback image
      setUrlImage("");
    }
  }, []);

  useEffect(() => {
    if (product?.image) {
      getUrlImage(product.image);
    }
  }, [product.image]);

  // Don't forget to clean up blob URLs when component unmounts
  useEffect(() => {
    return () => {
      if (urlImage && urlImage.startsWith("blob:")) {
        URL.revokeObjectURL(urlImage);
      }
    };
  }, [urlImage]);

  const handleQuickView = () => {
    navigate(`/chi-tiet-san-pham/${product.id}`); // Chuyển đến trang chi tiết sản phẩm
  };

  return (
    <Card className="product-card" hoverable>
      <div className="product-image-container">
        <img src={urlImage} alt={product?.name} className="product-image" />
        <div className="product-overlay">
          <Button type="primary" size="small" className="quick-view-btn" onClick={handleQuickView}>
            Xem nhanh
          </Button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="current-price">{product.price?.toLocaleString()} đ </span>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;