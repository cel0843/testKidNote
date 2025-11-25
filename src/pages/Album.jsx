import React from 'react';
import './Album.css';

const mockPhotos = [
    { id: 1, src: '/album-image-1.png', caption: '즐거운 미술 시간' },
    { id: 2, src: '/hero-image.png', caption: '신나는 야외 활동' },
    { id: 3, src: '/album-image-1.png', caption: '친구들과 함께' },
    { id: 4, src: '/hero-image.png', caption: '우리반 단체 사진' },
    { id: 5, src: '/album-image-1.png', caption: '집중하는 모습' },
    { id: 6, src: '/hero-image.png', caption: '행복한 하루' },
];

const Album = () => {
    return (
        <div className="page-container container">
            <div className="page-header">
                <h2>📸 포토 앨범</h2>
                <p>우리 아이들의 행복한 순간들을 공유합니다.</p>
            </div>

            <div className="photo-grid">
                {mockPhotos.map((photo) => (
                    <div key={photo.id} className="photo-card">
                        <div className="photo-wrapper">
                            <img src={photo.src} alt={photo.caption} loading="lazy" />
                        </div>
                        <div className="photo-caption">{photo.caption}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Album;
