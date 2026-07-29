import React, { useState } from 'react';
import { extractPdfText } from './pdfReader';
import { POSITIONS, calculateCompetencyScore, calculateSalary, parseApplicantText } from './salaryEngine';
import { Field, Metric, Panel } from './ui';

const initialForm = {
  name: '',
  birth: '',
  careerDays: '',
  position: '분야건설사업관리기술인',
  score: '',
  flags: { hasPq: false, hasDispatch: false, lacksCm: false, seniorRisk: false },
};

export default function SalaryScreen() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [pdfStatus, setPdfStatus] = useState('');
  const [readingPdf, setReadingPdf] = useState(false);

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const updateFlag = (key) => (event) => setForm((current) => ({
    ...current,
    flags: { ...current.flags, [key]: event.target.checked },
  }));

  const loadPdf = async (event) => {
    const [file] = event.target.files;
    if (!file) return;
    setReadingPdf(true);
    setPdfStatus('');
    try {
      const parsed = parseApplicantText(await extractPdfText(file));
      setForm((current) => ({
        ...current,
        ...parsed,
        careerDays: `${parsed.careerDays}`,
        score: parsed.careerDays ? `${calculateCompetencyScore(parsed.careerDays, parsed.flags.hasPq)}` : current.score,
      }));
      setPdfStatus('PDF에서 지원자 정보와 보정 항목을 불러왔습니다.');
      setError('');
    } catch {
      setError('PDF를 읽지 못했습니다. 텍스트가 포함된 경력증명서인지 확인하세요.');
    } finally {
      setReadingPdf(false);
    }
  };

  const fillScore = () => {
    try {
      const score = calculateCompetencyScore(Number(form.careerDays), form.flags.hasPq);
      setForm((current) => ({ ...current, score: `${score}` }));
      setError('');
    } catch (caught) {
      setError(caught.message);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    try {
      setResult(calculateSalary({ ...form, careerDays: Number(form.careerDays), score: Number(form.score) }));
      setError('');
    } catch (caught) {
      setError(caught.message);
    }
  };

  return (
    <div className="page">
      <header className="page__header">
        <span className="eyebrow">Salary Pilot</span>
        <h1>연봉 산정</h1>
        <p>경력, 직급, 역량 점수와 보정 요인을 바탕으로 제안 연봉을 검토합니다.</p>
      </header>

      <div className="work-grid">
        <Panel title="지원자 정보" eyebrow="입력">
          <form className="form-stack" onSubmit={submit}>
            <Field label="경력증명서 PDF">
              <input type="file" accept="application/pdf" onChange={loadPdf} disabled={readingPdf} />
            </Field>
            {pdfStatus && <p className="form-success" role="status">{pdfStatus}</p>}
            <div className="field-grid">
              <Field label="지원자 성명"><input value={form.name} onChange={update('name')} autoComplete="name" /></Field>
              <Field label="생년월일"><input type="date" value={form.birth} onChange={update('birth')} /></Field>
              <Field label="경력 일수"><input inputMode="numeric" value={form.careerDays} onChange={update('careerDays')} placeholder="3650" /></Field>
              <Field label="직급" className="field--wide">
                <select value={form.position} onChange={update('position')}>
                  {Object.keys(POSITIONS).map((position) => <option key={position}>{position}</option>)}
                </select>
              </Field>
              <Field label="역량 점수 (70~100)"><input inputMode="decimal" value={form.score} onChange={update('score')} placeholder="85" /></Field>
            </div>

            <fieldset className="check-group">
              <legend>보정 항목</legend>
              <label><input type="checkbox" checked={form.flags.hasPq} onChange={updateFlag('hasPq')} />기술자격/PQ 가점 (+5%)</label>
              <label><input type="checkbox" checked={form.flags.hasDispatch} onChange={updateFlag('hasDispatch')} />현장 투입 가능성 (+3%)</label>
              <label><input type="checkbox" checked={form.flags.lacksCm} onChange={updateFlag('lacksCm')} />CM 경력 보완 필요 (-3%)</label>
              <label><input type="checkbox" checked={form.flags.seniorRisk} onChange={updateFlag('seniorRisk')} />고령 인력 리스크 (-5%)</label>
            </fieldset>

            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="button-row">
              <button className="button button--secondary" type="button" onClick={fillScore}>역량 점수 자동 계산</button>
              <button className="button button--primary" type="submit">연봉 산정 실행</button>
            </div>
          </form>
        </Panel>

        <Panel title="연봉 검토 보고서" eyebrow="결과" className="result-panel">
          {!result ? (
            <div className="empty-state">지원자 정보를 입력하면 연봉 검토 결과가 표시됩니다.</div>
          ) : (
            <article className="salary-report">
              <div className="salary-hero">
                <span>최종 제안 연봉</span>
                <strong>{result.finalSalary.toLocaleString('ko-KR')}원</strong>
                <small>기준 {result.baseSalary.toLocaleString('ko-KR')}원 · 보정 {(result.adjustmentRate * 100).toFixed(1)}%</small>
              </div>
              <div className="metric-grid">
                <Metric label="나이" value={`만 ${result.age}세`} />
                <Metric label="인정 경력" value={`${result.careerYears}년`} />
                <Metric label="역량 등급" value={`${result.grade} (${result.score}점)`} />
                <Metric label="상한 검토" value={result.capMessage} />
              </div>
              <dl className="detail-list">
                <div><dt>적용 직급</dt><dd>{result.position}</dd></div>
                <div><dt>보정 항목</dt><dd>{result.adjustmentSummary}</dd></div>
                <div><dt>리스크 검토</dt><dd>{result.riskSummary}</dd></div>
              </dl>
              <button className="button button--primary print-button" onClick={() => window.print()}>인쇄 / PDF 저장</button>
            </article>
          )}
        </Panel>
      </div>
    </div>
  );
}
