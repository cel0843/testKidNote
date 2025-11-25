import React, { useState } from 'react';
import './DailyNote.css';

const mockNotes = [
    { id: 1, date: '2025-11-25', content: '오늘은 친구들과 블록 놀이를 재미있게 했어요. 밥도 아주 잘 먹었습니다!', teacher: '김선생님' },
    { id: 2, date: '2025-11-24', content: '낮잠 시간에 조금 뒤척였지만 금방 잠들었어요. 기분이 아주 좋아보입니다.', teacher: '이선생님' },
];

const DailyNote = () => {
    const [activeTab, setActiveTab] = useState('list'); // 'list' or 'write'

    return (
        <div className="page-container container">
            <div className="page-header">
                <h2>📝 알림장</h2>
                <p>오늘 우리 아이의 하루를 확인하세요.</p>
            </div>

            <div className="tab-buttons">
                <button
                    className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
                    onClick={() => setActiveTab('list')}
                >
                    알림장 목록
                </button>
                <button
                    className={`tab-btn ${activeTab === 'write' ? 'active' : ''}`}
                    onClick={() => setActiveTab('write')}
                >
                    알림장 쓰기 (선생님용)
                </button>
            </div>

            {activeTab === 'list' && (
                <div className="note-list">
                    {mockNotes.map((note) => (
                        <div key={note.id} className="note-card">
                            <div className="note-header">
                                <span className="note-date">{note.date}</span>
                                <span className="note-teacher">{note.teacher}</span>
                            </div>
                            <div className="note-content">
                                {note.content}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'write' && (
                <div className="note-form-container">
                    <form className="note-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label>날짜</label>
                            <input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="form-group">
                            <label>아이 이름</label>
                            <input type="text" placeholder="이름을 입력하세요" />
                        </div>
                        <div className="form-group">
                            <label>내용</label>
                            <textarea rows="5" placeholder="오늘의 활동 내용을 적어주세요."></textarea>
                        </div>
                        <button type="submit" className="submit-btn" onClick={() => alert('알림장이 전송되었습니다!')}>
                            전송하기
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default DailyNote;
