export const POSITIONS = {
  책임건설사업관리기술인: { minimum: 70000000, maximum: 90000000, cap: 93000000 },
  분야건설사업관리기술인: { minimum: 65000000, maximum: 75000000, cap: 75000000 },
};

export function calculateExactAge(birth, today = new Date()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
  if (!match) throw new Error('생년월일은 YYYY-MM-DD 형식이어야 합니다.');

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const birthday = new Date(year, month - 1, day);
  if (birthday.getFullYear() !== year || birthday.getMonth() !== month - 1 || birthday.getDate() !== day) {
    throw new Error('유효한 생년월일을 입력하세요.');
  }

  const birthdayPassed = today.getMonth() > birthday.getMonth()
    || (today.getMonth() === birthday.getMonth() && today.getDate() >= birthday.getDate());
  return today.getFullYear() - birthday.getFullYear() - (birthdayPassed ? 0 : 1);
}

export function calculateCompetencyScore(careerDays, hasPq) {
  if (!Number.isFinite(careerDays) || careerDays < 0) throw new Error('경력 일수는 0 이상이어야 합니다.');
  const careerYears = careerDays / 365.25;
  let careerScore;
  if (careerYears <= 3) careerScore = 1 + careerYears * 1.63;
  else if (careerYears <= 7) careerScore = 10 + (careerYears - 3) * 1.25;
  else careerScore = 20 + (careerYears - 6.32) * 0.93;
  return Math.round(Math.min(100, (hasPq ? 40 : 30) + 20 + Math.min(40, careerScore)) * 100) / 100;
}

export function calculateSalary(applicant, today = new Date()) {
  const band = POSITIONS[applicant.position];
  if (!applicant.name.trim()) throw new Error('지원자 성명을 입력하세요.');
  if (!band) throw new Error('직급을 선택하세요.');
  if (!Number.isFinite(applicant.careerDays) || applicant.careerDays < 0) throw new Error('경력 일수는 0 이상이어야 합니다.');
  if (!Number.isFinite(applicant.score) || applicant.score < 70 || applicant.score > 100) {
    throw new Error('점수는 70~100 범위여야 합니다.');
  }

  const age = calculateExactAge(applicant.birth, today);
  const baseSalary = band.minimum + ((applicant.score - 70) / 30) * (band.maximum - band.minimum);
  const adjustment = calculateAdjustment(age, applicant.flags);
  const beforeCap = Math.ceil((baseSalary * (1 + adjustment.rate)) / 10000) * 10000;

  return {
    ...applicant,
    age,
    careerYears: Math.round((applicant.careerDays / 365.25) * 100) / 100,
    grade: applicant.score >= 95 ? 'S' : applicant.score >= 85 ? 'A' : 'B',
    baseSalary: Math.trunc(baseSalary),
    adjustmentRate: adjustment.rate,
    adjustmentSummary: adjustment.items.length ? adjustment.items.join(', ') : '해당 없음',
    riskSummary: adjustment.risks.length ? adjustment.risks.join(', ') : '특이 리스크 없음',
    finalSalary: Math.min(beforeCap, band.cap),
    capMessage: beforeCap > band.cap ? `상한 적용: ${band.cap.toLocaleString('ko-KR')}원` : '상한 범위 이내',
  };
}

function calculateAdjustment(age, flags) {
  let rate = 0;
  const items = [];
  const risks = [];
  if (flags.hasPq) { rate += 0.05; items.push('기술자격/PQ 가점 +5.0%'); }
  else risks.push('기술자격 또는 PQ 가점 없음');
  if (flags.hasDispatch) { rate += 0.03; items.push('현장 투입 가능성 +3.0%'); }
  if (flags.lacksCm) {
    rate -= 0.03;
    items.push('CM 경력 보완 필요 -3.0%');
    risks.push('CM 경력 보완 필요');
  }
  if (age >= 60 || flags.seniorRisk) {
    rate -= 0.05;
    items.push('고령 인력 리스크 -5.0%');
    risks.push('고령 인력 운영 리스크');
  }
  return { rate, items, risks };
}

export function parseApplicantText(text, today = new Date()) {
  const nameMatch = /성명\s*\(한글\)\s*([가-힣]{2,5})|성명\s*:\s*([가-힣]{2,5})/.exec(text);
  const birthMatch = /생년월일\s*[: ]\s*(\d{2,4})[.\-/](\d{2})[.\-/](\d{2})/.exec(text);
  const daysMatch = /(?:인정일수\s*합계|총\s*인정일수|경력일수)\s*([0-9,]+)/.exec(text);
  const birth = birthMatch ? normalizeBirth(birthMatch.slice(1)) : '';
  const hasCm = /건설사업관리|\bCM\b/i.test(text);

  return {
    name: nameMatch ? nameMatch[1] ?? nameMatch[2] : '',
    birth,
    careerDays: daysMatch ? Number(daysMatch[1].replaceAll(',', '')) : 0,
    flags: {
      hasPq: /기술사|PQ/.test(text),
      hasDispatch: false,
      lacksCm: !hasCm,
      seniorRisk: birth ? calculateExactAge(birth, today) >= 60 : false,
    },
  };
}

function normalizeBirth([rawYear, month, day]) {
  const year = rawYear.length === 2 ? `${Number(rawYear) > 30 ? '19' : '20'}${rawYear}` : rawYear;
  return `${year}-${month}-${day}`;
}
