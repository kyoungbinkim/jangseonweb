import React from 'react';

export function YooshinMark({ compact = false }) {
  return (
    <div
      className={`yooshin-mark ${compact ? 'yooshin-mark--compact' : ''}`}
      role="img"
      aria-label={compact ? '유신 브랜드' : '유신 홈'}
    >
      <img
        className="yooshin-mark__symbol"
        src={`${process.env.PUBLIC_URL}/yooshin-icon.png`}
        width="256"
        height="256"
        alt=""
      />
      <span className="yooshin-mark__word">
        <b>YOOSHIN</b>
        <small>유신</small>
      </span>
    </div>
  );
}

export default function HomeScreen() {
  return (
    <section className="home-screen">
      <h1 className="sr-only">유신 업무 도구</h1>
      <img
        className="home-screen__image"
        src={`${process.env.PUBLIC_URL}/yooshin-home.png`}
        width="1520"
        height="979"
        alt="유신 홈"
        fetchPriority="high"
      />
    </section>
  );
}
