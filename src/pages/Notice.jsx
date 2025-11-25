import React from 'react';
import './Notice.css';

const mockNotices = [
    { id: 1, title: '11월 현장학습 안내', date: '2025-11-20', author: '원장님' },
    { id: 2, title: '겨울철 건강관리 수칙', date: '2025-11-18', author: '보건교사' },
    { id: 3, title: '학부모 상담 주간 운영', date: '2025-11-15', author: '원장님' },
    { id: 4, title: '11월 식단표 변경 안내', date: '2025-11-10', author: '영양사' },
    { id: 5, title: '할로윈 파티 사진 업데이트', date: '2025-11-01', author: '관리자' },
];

const Notice = () => {
    return (
        <div className="page-container container">
            <div className="page-header">
                <h2>📢 공지사항</h2>
                <p>어린이집의 새로운 소식을 알려드립니다.</p>
            </div>

            <div className="notice-list">
                <div className="notice-header-row">
                    <span className="col-id">번호</span>
                    <span className="col-title">제목</span>
                    <span className="col-author">작성자</span>
                    <span className="col-date">작성일</span>
                </div>
                {mockNotices.map((notice) => (
                    <div key={notice.id} className="notice-row">
                        <span className="col-id">{notice.id}</span>
                        <span className="col-title">{notice.title}</span>
                        <span className="col-author">{notice.author}</span>
                        <span className="col-date">{notice.date}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notice;
