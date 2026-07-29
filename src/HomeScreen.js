import React from 'react';

export function YooshinMark({ compact = false }) {
  return (
    <div className={`yooshin-mark ${compact ? 'yooshin-mark--compact' : ''}`} aria-label={compact ? '유신 브랜드' : '유신 홈'}>
      <span className="yooshin-mark__symbol">Y</span>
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
      <YooshinMark />
    </section>
  );
}
