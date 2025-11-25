import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-info">
                    <h3>키드노트 어린이집</h3>
                    <p>서울시 강남구 테헤란로 123</p>
                    <p>전화: 02-1234-5678 | 이메일: contact@kidnote.com</p>
                </div>
                <div className="footer-copyright">
                    <p>&copy; 2025 KidNote Daycare. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
