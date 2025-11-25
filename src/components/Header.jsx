import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <Link to="/">
                        <span className="logo-icon">🍌</span>
                        <span className="logo-text">키드노트</span>
                    </Link>
                </div>
                <nav className="nav">
                    <ul className="nav-list">
                        <li><Link to="/notice">공지사항</Link></li>
                        <li><Link to="/album">앨범</Link></li>
                        <li><Link to="/dailynote">알림장</Link></li>
                        <li><Link to="/community">커뮤니티</Link></li>
                        <li><Link to="/menu">식단표</Link></li>
                        <li><Link to="/schedule">일정표</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
