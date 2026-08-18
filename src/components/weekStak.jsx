import React from 'react';
import '../App.css';

export default function WeekStack() {
    const days = [
        'شنبه',
        'یکشنبه',
        'دوشنبه',
        'سه‌شنبه',
        'چهارشنبه',
        'پنج‌شنبه',
        'جمعه',
    ];

    // این عدد فاصله عمودی بین لایه‌ها را تعیین می‌کند
    const stepZ = 40;

    return (
        <div className="canvas">
            <div className="stack-container">
                {days.map((day, index) => (
                    <div
                        key={day}
                        className={`card ${day === 'چهارشنبه' ? 'active' : ''}`}
                        style={{
                            // محاسبه خودکار ارتفاع هر لایه بر اساس ایندکس
                            transform: `translateZ(${(days.length - index - 1) * stepZ}px)`,
                            zIndex: days.length - index
                        }}
                    >
                        <span className="text">{day}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


