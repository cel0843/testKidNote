import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-image-container">
                {/* Using the image we copied earlier */}
                <img src="/hero-image.png" alt="Happy Daycare" className="hero-image" />
                <div className="hero-overlay">
                    <div className="container hero-content">
                        <h1>아이들의 꿈이 자라는 곳,<br />키드노트 어린이집</h1>
                        <p>사랑과 정성으로 아이들의 행복한 성장을 함께합니다.</p>
                        <button className="cta-button">입학 상담 신청하기</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
