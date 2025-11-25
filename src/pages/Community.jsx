import React from 'react';
import './Community.css';

const mockPosts = [
    { id: 1, title: '이번 주말에 아이들과 갈만한 곳 추천해주세요!', author: '지수맘', date: '2025-11-25', comments: 3 },
    { id: 2, title: '아이들 간식 어떤거 챙겨주시나요?', author: '민준파파', date: '2025-11-24', comments: 5 },
    { id: 3, title: '독감 예방접종 하셨나요?', author: '서연맘', date: '2025-11-23', comments: 8 },
    { id: 4, title: '중고 장난감 나눔합니다~', author: '하준맘', date: '2025-11-22', comments: 2 },
];

const Community = () => {
    return (
        <div className="page-container container">
            <div className="page-header">
                <h2>💬 커뮤니티</h2>
                <p>학부모님들의 자유로운 소통 공간입니다.</p>
            </div>

            <div className="community-actions">
                <button className="write-btn">글쓰기</button>
            </div>

            <div className="community-list">
                {mockPosts.map((post) => (
                    <div key={post.id} className="community-post">
                        <div className="post-main">
                            <h3 className="post-title">{post.title}</h3>
                            <div className="post-meta">
                                <span className="post-author">{post.author}</span>
                                <span className="post-date">{post.date}</span>
                            </div>
                        </div>
                        <div className="post-comments">
                            <span className="comment-icon">💬</span>
                            <span className="comment-count">{post.comments}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Community;
