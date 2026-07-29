import {
  calculateCompetencyScore,
  calculateSalary,
  parseApplicantText,
} from './salaryEngine';

describe('salary engine', () => {
  test('calculates the capped salary when positive adjustments apply', () => {
    const result = calculateSalary({
      name: '홍길동',
      birth: '1980-01-01',
      careerDays: 3650,
      position: '분야건설사업관리기술인',
      score: 85,
      flags: {
        hasPq: true,
        hasDispatch: true,
        lacksCm: false,
        seniorRisk: false,
      },
    }, new Date('2026-07-29T00:00:00'));

    expect(result.grade).toBe('A');
    expect(result.finalSalary).toBe(75000000);
    expect(result.capMessage).toContain('상한 적용');
  });

  test('calculates competency score from career and qualification', () => {
    expect(calculateCompetencyScore(3650, true)).toBe(83.42);
  });

  test('extracts applicant fields and adjustment flags from PDF text', () => {
    const parsed = parseApplicantText(
      '성명(한글) 최윤호 생년월일 67.02.10 인정일수 합계 3,650 기술사 건설사업관리',
      new Date('2026-07-29T00:00:00'),
    );

    expect(parsed).toEqual({
      name: '최윤호',
      birth: '1967-02-10',
      careerDays: 3650,
      flags: {
        hasPq: true,
        hasDispatch: false,
        lacksCm: false,
        seniorRisk: false,
      },
    });
  });
});
