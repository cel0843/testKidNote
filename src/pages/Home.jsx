import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />

            <section className="features-section container">
                <div className="feature-card">
                    <div className="feature-icon">📢</div>
                    <h3>공지사항</h3>
                    <p>어린이집의 새로운 소식을<br />빠르게 확인하세요.</p>
                    <Link to="/notice" className="feature-link">바로가기 &rarr;</Link>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">📸</div>
                    <h3>포토 앨범</h3>
                    <p>우리 아이들의 활동 모습을<br />사진으로 만나보세요.</p>
                    <Link to="/album" className="feature-link">바로가기 &rarr;</Link>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">📝</div>
                    <h3>알림장</h3>
                    <p>선생님이 보내주시는<br />일일 활동 내역입니다.</p>
                    <Link to="/dailynote" className="feature-link">바로가기 &rarr;</Link>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🍽️</div>
                    <h3>식단표</h3>
                    <p>건강하고 맛있는<br />이달의 식단입니다.</p>
                    <Link to="/menu" className="feature-link">바로가기 &rarr;</Link>
                </div>
            </section>

            <section className="info-section">
                <div className="container">
                    <div className="info-grid">
                        <div className="info-item">
                            <h3>운영 시간</h3>
                            <p>평일: 07:30 - 19:30</p>
                            <p>토요일: 09:00 - 15:00</p>
                            <p>일요일/공휴일 휴무</p>
                        </div>
                        <div className="info-item">
                            <h3>상담 문의</h3>
                            <p>전화: 02-1234-5678</p>
                            <p>카카오톡: @KidNote</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
