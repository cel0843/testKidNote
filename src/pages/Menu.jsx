import React from 'react';
import './Menu.css';

const mockMenu = [
    { day: '월', date: '11/25', lunch: '현미밥, 미역국, 불고기, 시금치나물, 김치', snack: '우유, 바나나' },
    { day: '화', date: '11/26', lunch: '보리밥, 된장찌개, 고등어구이, 계란말이, 깍두기', snack: '요구르트, 찐고구마' },
    { day: '수', date: '11/27', lunch: '카레라이스, 유부장국, 치킨너겟, 과일샐러드, 단무지', snack: '오렌지 주스, 샌드위치' },
    { day: '목', date: '11/28', lunch: '차조밥, 콩나물국, 제육볶음, 잡채, 배추김치', snack: '두유, 인절미' },
    { day: '금', date: '11/29', lunch: '잔치국수, 주먹밥, 떡볶이, 김말이튀김, 쥬시쿨', snack: '제철 과일' },
];

const Menu = () => {
    return (
        <div className="page-container container">
            <div className="page-header">
                <h2>🍽️ 이번 주 식단표</h2>
                <p>우리 아이들의 건강하고 맛있는 점심 식단입니다.</p>
            </div>

            <div className="menu-table-container">
                <table className="menu-table">
                    <thead>
                        <tr>
                            <th className="th-day">요일</th>
                            <th className="th-lunch">점심</th>
                            <th className="th-snack">오후 간식</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockMenu.map((item) => (
                            <tr key={item.day}>
                                <td className="td-day">
                                    <div className="day-name">{item.day}</div>
                                    <div className="day-date">{item.date}</div>
                                </td>
                                <td className="td-lunch">{item.lunch}</td>
                                <td className="td-snack">{item.snack}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Menu;
