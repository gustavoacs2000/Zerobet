export const HOUSE_MARGIN = 0.08;

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2
  }).format(Number.isFinite(value) ? value : 0);
}

export function clampMoney(value: number) {
  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }

  return value;
}

export function expectedAnnualLoss(weeklyAmount: number, margin = HOUSE_MARGIN) {
  return clampMoney(weeklyAmount) * 52 * margin;
}

export function historicNetLoss(deposits: number, withdrawals: number) {
  return clampMoney(deposits) - clampMoney(withdrawals);
}

export function compoundDebt(principal: number, monthlyRatePercent: number, months = 12) {
  const monthlyRate = clampMoney(monthlyRatePercent) / 100;
  return clampMoney(principal) * (1 + monthlyRate) ** months;
}

export function savedMoneyProjection(monthlyDeposit: number, monthlyRatePercent: number, months: number) {
  const deposit = clampMoney(monthlyDeposit);
  const rate = clampMoney(monthlyRatePercent) / 100;
  const safeMonths = Math.max(0, Math.floor(months));

  if (rate === 0) {
    return deposit * safeMonths;
  }

  return deposit * (((1 + rate) ** safeMonths - 1) / rate);
}

export function monthlyFromWeekly(weeklyAmount: number) {
  return (clampMoney(weeklyAmount) * 52) / 12;
}
