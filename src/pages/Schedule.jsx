import React from 'react';
import './Schedule.css';

const mockSchedule = [
    { id: 1, date: '11/05', day: '화', title: '소방 대피 훈련', type: 'safety' },
    { id: 2, date: '11/11', day: '월', title: '빼빼로데이 행사', type: 'event' },
    { id: 3, date: '11/20', day: '수', title: '가을 소풍 (서울대공원)', type: 'trip' },
    { id: 4, date: '11/28', day: '목', title: '11월 생일잔치', type: 'party' },
];

const Schedule = () => {
    return (
        <div className="page-container container">
            <div className="page-header">
                <h2>🗓️ 11월 주요 일정</h2>
                <p>어린이집의 즐거운 행사 일정을 확인하세요.</p>
            </div>

            <div className="schedule-list">
                {mockSchedule.map((item) => (
                    <div key={item.id} className={`schedule-item type-${item.type}`}>
                        <div className="schedule-date-box">
                            <span className="schedule-date">{item.date}</span>
                            <span className="schedule-day">({item.day})</span>
                        </div>
                        <div className="schedule-content">
                            <h3 className="schedule-title">{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Schedule;
