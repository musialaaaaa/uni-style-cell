import React from 'react';
import './Footer.css';
import payment1 from '../assets/images/payment-1.png'
import payment2 from '../assets/images/payment-2.png'
import payment3 from '../assets/images/payment-3.png'
import payment4 from '../assets/images/payment-4.png'
import payment5 from '../assets/images/payment-5.png'
import payment6 from '../assets/images/payment-6.png'
import payment7 from '../assets/images/payment-7.png'
import payment8 from '../assets/images/payment-8.png'
import payment9 from '../assets/images/payment-9.png'
import payment10 from '../assets/images/payment-10.png'


const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LIÊN HỆ</h3>
            <div className="contact-info">
              <p>• <a href="tel:19008697">1900 8697</a></p>
              <p>• <a href="mailto:dongphucsangxinmin@gmail.com">dongphucsangxinmin@gmail.com</a></p>
              <p>• <a href="#">Số 25 ngách 208/2 Đường Trần Cung - Cổ Nhuế - Bắc Từ Liêm - Hà Nội</a></p>
            </div>
            <div className="footer-payment-methods ">
              <h4>Phương thức thanh toán</h4>
              <div className="payment-logos">
                <div className="payment-row">
                  <div className="payment-logo"><img  className="payment-image" src={payment1} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment2} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment3} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment4} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment5} alt="" /></div>
                </div>
                <div className="payment-row">
								<div className="payment-logo"><img  className="payment-image" src={payment6} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment7} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment8} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment9} alt="" /></div>
									<div className="payment-logo"><img  className="payment-image" src={payment10} alt="" /></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>ĐẶT ÁO Uni_style</h3>
            <div className="footer-links">
              <p>• <a href="#">Quy trình đặt hàng</a></p>
              <p>• <a href="#">Góc chọn áo</a></p>
              <p>• <a href="#">Tư vấn chọn size</a></p>
              <p>• <a href="#">Ưu đãi quà tặng</a></p>
              <p>• <a href="#">Miễn phí vận chuyển</a></p>
              <p>• <a href="#">Chính sách bảo hành</a></p>
              <p>• <a href="#">Hình thức thanh toán</a></p>
              <p>• <a href="#">Câu hỏi thường gặp</a></p>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>ĐỒNG PHỤC uni_style</h3>
            <p className="company-description">
              Uni_style tự hào là thương hiệu cung cấp đồng phục uy tín, chất lượng hàng đầu miền Bắc. Chúng tôi luôn nỗ lực dùng tất cả tâm huyết và trí lực của mình để mang tới cho các bạn những sản phẩm tuyệt vời nhất.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
