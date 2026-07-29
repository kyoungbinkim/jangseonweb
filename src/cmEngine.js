const CM_STANDARD_2026 = {
  commonLaborWage: 172068,
  directExpenseRate: 0.15,
  vatRate: 0.1,
};

export function calculateCmReport({ projectName, projectCost, projectDuration }) {
  const name = projectName.trim();
  const cost = Number(projectCost);
  const duration = Number(projectDuration);

  if (!name) throw new Error('사업명을 입력하세요.');
  if (!Number.isFinite(cost) || cost <= 0) throw new Error('공사비는 0보다 큰 숫자여야 합니다.');
  if (!Number.isFinite(duration) || duration <= 0) throw new Error('기간은 0보다 큰 숫자여야 합니다.');

  const laborCost = Math.round(duration * CM_STANDARD_2026.commonLaborWage);
  const directExpense = Math.round(laborCost * CM_STANDARD_2026.directExpenseRate);
  const supplyAmount = laborCost + directExpense;
  const vat = Math.round(supplyAmount * CM_STANDARD_2026.vatRate);

  return {
    id: window.crypto?.randomUUID?.() ?? `${Date.now()}`,
    projectName: name,
    projectCost: cost,
    averageDuration: duration,
    laborCost,
    directExpense,
    supplyAmount,
    vat,
    totalAmount: supplyAmount + vat,
    createdAt: new Date().toLocaleString('ko-KR'),
  };
}

export function buildCmReportText(report) {
  return [
    '[CM 대가 산출 결과]',
    '',
    `사업명: ${report.projectName}`,
    `공사비: ${formatWon(report.projectCost)}억원`,
    `기간: ${report.averageDuration}개월`,
    `노무비: ${formatWon(report.laborCost)}원`,
    `직접경비: ${formatWon(report.directExpense)}원`,
    `공급가액: ${formatWon(report.supplyAmount)}원`,
    `부가가치세: ${formatWon(report.vat)}원`,
    `총 합계: ${formatWon(report.totalAmount)}원`,
    `생성일시: ${report.createdAt}`,
  ].join('\n');
}

export function formatWon(value) {
  return Number(value).toLocaleString('ko-KR');
}
