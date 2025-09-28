import { useEffect, useMemo, useState } from "react";
import { Row, Col } from "antd";
import Footer from "../components/Footer";
import Header from "../components/Header";
import "./HomePage.css";
import heroBanner from "../assets/images/hero-banner.jpg";
import ProductCard from "../components/ProductCard";
import contentBanner from "../assets/images/content-banner.png";
import poloBanner from "../assets/images/polo-banner.png";
import customerBanner from "../assets/images/customer-banner.png";
import useProducts from "../hooks/product.jsx";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { products: productsFetch, loading, error, fetchProducts } = useProducts();

  const products = useMemo(() => {
    if (searchTerm.trim() === "") {
      return productsFetch;
    }
    return productsFetch.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [productsFetch, searchTerm]);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Thêm hiệu ứng scroll mượt
    });
  }, []); // Empty dependency array để chỉ chạy một lần khi component mount

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      {/* Header */}
      <Header setSearchTerm={setSearchTerm} />

      {/* Hero Banner */}
      <section className="hero-banner">
        <img src={heroBanner} alt="hero-banner" className="hero-banner-img" />
      </section>

      {/* Top Selling Products */}
      <section className="product-section">
        <div className="section-container">
          <div className="section-header">
            <div className="section-banner">
              <h2>Top đồng phục bán chạy</h2>
            </div>
          </div>
          <Row gutter={[24, 24]}>
            {products
              ?.filter(product => product.status === "ACTIVE" && product.imageFileName) // Lọc sản phẩm có trạng thái "ACTIVE" và topSelling true
              .map(product => {
                const productRef = {
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.imageFileName,
                  originalPrice: product.originalPrice,
                  // discount: product.discount,
                };
                return (
                  <Col xs={24} sm={12} md={8} key={product.id}>
                    <ProductCard product={productRef} />
                  </Col>
                );
              })}
          </Row>
        </div>
      </section>

      {/* SOULMATE Collection Banner */}
      <section className="section">
        <div className="soulmate-container">
          <div className="soulmate-content">
            <img src={contentBanner} alt="" className="soulmate-banner" />
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section className="customers-section">
        <div className="container">
          <div className="customers-content">
            <div className="customers-text">
              <h2>KHÁCH HÀNG CỦA UNISTYLE</h2>
              <p>Hàng nghìn học sinh đã tin tưởng lựa chọn UNI STYLE</p>
            </div>
            <div className="customers-image">
              <img src={customerBanner} alt="Customers" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
