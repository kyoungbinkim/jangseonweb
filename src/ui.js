import React from 'react';

export function Field({ label, children, className = '' }) {
  return (
    <label className={`field ${className}`}>
      <span className="field__label">{label}</span>
      {children}
    </label>
  );
}

export function Panel({ title, eyebrow, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      <header className="panel__header">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}

export function Metric({ label, value, emphasized = false }) {
  return (
    <div className={`metric ${emphasized ? 'metric--emphasized' : ''}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
