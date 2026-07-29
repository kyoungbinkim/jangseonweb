import React, { useState } from 'react';
import { buildCmReportText, calculateCmReport, formatWon } from './cmEngine';
import { Field, Metric, Panel } from './ui';

const STORAGE_KEY = '@CM_REPORT_HISTORY_v8';

function loadHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function downloadReport(report) {
  const blob = new Blob([`\uFEFF${buildCmReportText(report)}`], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${report.projectName.replace(/[^a-zA-Z0-9가-힣]/g, '_')}_CM_Report.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function CMScreen() {
  const [form, setForm] = useState({ projectName: '', projectCost: '', projectDuration: '' });
  const [report, setReport] = useState(null);
  const [history, setHistory] = useState(loadHistory);
  const [autoSave, setAutoSave] = useState(true);
  const [error, setError] = useState('');
  const [copyLabel, setCopyLabel] = useState('결과 복사');

  const update = (key) => (event) => {
    const value = key === 'projectName' ? event.target.value : event.target.value.replace(/[^0-9.]/g, '');
    setForm((current) => ({ ...current, [key]: value }));
  };

  const save = (nextReport) => {
    const nextHistory = [nextReport, ...history.filter((item) => item.id !== nextReport.id)].slice(0, 50);
    setHistory(nextHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
  };

  const submit = (event) => {
    event.preventDefault();
    try {
      const nextReport = calculateCmReport(form);
      setReport(nextReport);
      setError('');
      if (autoSave) save(nextReport);
    } catch (caught) {
      setError(caught.message);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(buildCmReportText(report));
    setCopyLabel('복사됨');
    window.setTimeout(() => setCopyLabel('결과 복사'), 1500);
  };

  const clear = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  };

  return (
    <div className="page">
      <header className="page__header">
        <span className="eyebrow">2026 CM 기준</span>
        <h1>CM 대가 산출</h1>
        <p>공사비와 수행 기간을 기준으로 노무비, 직접경비, 부가가치세를 계산합니다.</p>
      </header>

      <div className="work-grid">
        <Panel title="산출 조건" eyebrow="입력">
          <form className="form-stack" onSubmit={submit}>
            <Field label="사업명">
              <input value={form.projectName} onChange={update('projectName')} placeholder="예: 남부 연결도로 건설사업관리" />
            </Field>
            <div className="field-grid">
              <Field label="공사비 (억원)">
                <input inputMode="decimal" value={form.projectCost} onChange={update('projectCost')} placeholder="150" />
              </Field>
              <Field label="기간 (개월)">
                <input inputMode="decimal" value={form.projectDuration} onChange={update('projectDuration')} placeholder="30" />
              </Field>
            </div>
            <label className="toggle">
              <input type="checkbox" checked={autoSave} onChange={(event) => setAutoSave(event.target.checked)} />
              <span>산출 결과 자동 저장</span>
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button--primary" type="submit">대가 산출 실행</button>
          </form>
        </Panel>

        <Panel title="산출 결과" eyebrow="보고서" className="result-panel">
          {!report ? (
            <div className="empty-state">조건을 입력하면 산출 결과가 여기에 표시됩니다.</div>
          ) : (
            <>
              <div className="metric-grid">
                <Metric label="공사비" value={`${formatWon(report.projectCost)}억원`} />
                <Metric label="수행 기간" value={`${report.averageDuration}개월`} />
                <Metric label="공급가액" value={`${formatWon(report.supplyAmount)}원`} />
                <Metric label="총 합계" value={`${formatWon(report.totalAmount)}원`} emphasized />
              </div>
              <dl className="detail-list">
                <div><dt>노무비</dt><dd>{formatWon(report.laborCost)}원</dd></div>
                <div><dt>직접경비</dt><dd>{formatWon(report.directExpense)}원</dd></div>
                <div><dt>부가가치세</dt><dd>{formatWon(report.vat)}원</dd></div>
              </dl>
              <div className="button-row">
                <button className="button button--primary" onClick={() => downloadReport(report)}>파일 저장</button>
                <button className="button button--secondary" onClick={copy}>{copyLabel}</button>
                {!autoSave && <button className="button button--quiet" onClick={() => save(report)}>이력 저장</button>}
              </div>
            </>
          )}
        </Panel>
      </div>

      <Panel title="저장 이력" eyebrow={`${history.length}건`} className="history-panel">
        {history.length === 0 ? (
          <div className="empty-state empty-state--compact">저장된 산출 내역이 없습니다.</div>
        ) : (
          <>
            <div className="history-list">
              {history.map((item) => (
                <article className="history-item" key={item.id}>
                  <div>
                    <strong>{item.projectName}</strong>
                    <span>{item.averageDuration}개월 · {formatWon(item.totalAmount)}원</span>
                  </div>
                  <button className="button button--quiet" onClick={() => setReport(item)}>불러오기</button>
                </article>
              ))}
            </div>
            <button className="button button--danger" onClick={clear}>이력 삭제</button>
          </>
        )}
      </Panel>
    </div>
  );
}
