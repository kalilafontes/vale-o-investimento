import Decimal from "decimal.js";

Decimal.set({ precision: 40, rounding: Decimal.ROUND_HALF_UP });

export type MoneyFields = {
  equipment: string;
  shipping: string;
  installation: string;
  accessories: string;
  training: string;
  renovation: string;
  initialStock: string;
  otherInitial: string;
};

export type SimulationInput = {
  name: string;
  equipmentDescription: string;
  otherCostsDescription: string;
  operationStartDate: string;
  initialCosts: MoneyFields;
  averagePrice: string;
  monthlyQuantity: string;
  variableCost: string;
  fixedExpenses: string;
  taxesPercent: string;
  feesPercent: string;
  maintenanceReserve: string;
  desiredPaybackMonths: string;
  pessimisticPercent: string;
  optimisticPercent: string;
};

export type ScenarioKind = "pessimistic" | "probable" | "optimistic";
export type RecoveryStatus =
  | "recovered"
  | "outside-horizon"
  | "no-finite-recovery";

export type BalancePoint = { month: number; value: string };

export type ScenarioResult = {
  kind: ScenarioKind;
  label: string;
  adjustmentPercent: string;
  quantity: string;
  taxesAndFeesPerSale: string;
  netRevenuePerSale: string;
  marginPerSale: string;
  monthlyNetResult: string;
  averageNetPerSale: string | null;
  exactSalesNeeded: string | null;
  displayedSalesNeeded: string | null;
  exactMonths: string | null;
  displayedMonths: string | null;
  exactDays: string | null;
  displayedDays: number | null;
  recoveryDate: string | null;
  status: RecoveryStatus;
  balances: BalancePoint[];
};

export type CalculationResult = {
  initialInvestment: string;
  totalPercentage: string;
  decision: {
    desiredPaybackMonths: string;
    requiredMonthlyNetResult: string;
    exactQuantityForPayback: string | null;
    displayedQuantityForPayback: string | null;
    monthlyRevenueForPayback: string | null;
    exactSuggestedPriceForPayback: string;
    displayedSuggestedPriceForPayback: string;
    paybackTargetMet: boolean;
  };
  recoveryTargets: Array<{
    month: number;
    requiredMonthlyNetResult: string;
    exactMonthlyQuantity: string | null;
    displayedMonthlyQuantity: string | null;
    requiredMonthlyRevenue: string | null;
  }>;
  scenarios: Record<ScenarioKind, ScenarioResult>;
};

export type ValidationErrors = Partial<Record<keyof SimulationInput | `initialCosts.${keyof MoneyFields}`, string>>;

const MONEY_MAX = new Decimal("999999999.99");
const QUANTITY_MAX = new Decimal("1000000");

function d(value?: string) {
  return new Decimal(value || 0);
}

function canonical(value: Decimal) {
  return value.toFixed();
}

function hasAtMostTwoDecimals(value: string) {
  return /^\d+(?:[.,]\d{1,2})?$/.test(value.trim());
}

export function normalizeDecimalInput(value: string) {
  return value.trim().replace(",", ".");
}

export function todayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createEmptyInput(): SimulationInput {
  return {
    name: "",
    equipmentDescription: "",
    otherCostsDescription: "",
    operationStartDate: todayIso(),
    initialCosts: {
      equipment: "",
      shipping: "",
      installation: "",
      accessories: "",
      training: "",
      renovation: "",
      initialStock: "",
      otherInitial: "",
    },
    averagePrice: "",
    monthlyQuantity: "",
    variableCost: "",
    fixedExpenses: "",
    taxesPercent: "0",
    feesPercent: "0",
    maintenanceReserve: "0",
    desiredPaybackMonths: "24",
    pessimisticPercent: "-20",
    optimisticPercent: "20",
  };
}

export function validateSimulation(input: SimulationInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const moneyEntries = Object.entries(input.initialCosts) as [keyof MoneyFields, string][];

  const validateMoney = (key: keyof SimulationInput | `initialCosts.${keyof MoneyFields}`, value: string, required = false) => {
    const normalized = normalizeDecimalInput(value || "0");
    if (required && !value.trim()) {
      errors[key] = "Informe um valor.";
      return;
    }
    if (!hasAtMostTwoDecimals(value || "0")) {
      errors[key] = "Use um valor com no máximo duas casas decimais.";
      return;
    }
    const valueDecimal = d(normalized);
    if (valueDecimal.isNegative() || valueDecimal.greaterThan(MONEY_MAX)) {
      errors[key] = "Use um valor entre R$ 0,00 e R$ 999.999.999,99.";
    }
  };

  moneyEntries.forEach(([key, value]) => validateMoney(`initialCosts.${key}`, value));
  validateMoney("averagePrice", input.averagePrice, true);
  validateMoney("variableCost", input.variableCost);
  validateMoney("fixedExpenses", input.fixedExpenses);
  validateMoney("maintenanceReserve", input.maintenanceReserve);

  const investment = moneyEntries.reduce((total, [, value]) => total.plus(d(normalizeDecimalInput(value || "0"))), new Decimal(0));
  if (investment.lessThanOrEqualTo(0)) errors.initialCosts = "O investimento inicial total deve ser maior que zero.";
  if (investment.greaterThan(MONEY_MAX)) errors.initialCosts = "O investimento inicial total não pode ultrapassar R$ 999.999.999,99.";
  if (!errors.averagePrice && d(normalizeDecimalInput(input.averagePrice || "0")).lessThanOrEqualTo(0)) errors.averagePrice = "O preço médio deve ser maior que zero.";

  if (!/^\d+$/.test(input.monthlyQuantity.trim())) {
    errors.monthlyQuantity = "Informe um número inteiro de 1 a 1.000.000.";
  } else {
    const quantity = d(input.monthlyQuantity);
    if (quantity.lessThan(1) || quantity.greaterThan(QUANTITY_MAX)) errors.monthlyQuantity = "Informe um número inteiro de 1 a 1.000.000.";
  }

  if (!/^\d+$/.test((input.desiredPaybackMonths || "").trim()) || d(input.desiredPaybackMonths).lessThan(1) || d(input.desiredPaybackMonths).greaterThan(60)) {
    errors.desiredPaybackMonths = "Informe um prazo inteiro de 1 a 60 meses.";
  }

  const validatePercent = (key: "taxesPercent" | "feesPercent", value: string) => {
    const normalized = normalizeDecimalInput(value || "0");
    if (!hasAtMostTwoDecimals(value || "0") || d(normalized).lessThan(0) || d(normalized).greaterThan("99.99")) {
      errors[key] = "Use um percentual entre 0% e 99,99%.";
    }
  };
  validatePercent("taxesPercent", input.taxesPercent);
  validatePercent("feesPercent", input.feesPercent);
  if (!errors.taxesPercent && !errors.feesPercent && d(normalizeDecimalInput(input.taxesPercent)).plus(d(normalizeDecimalInput(input.feesPercent))).greaterThanOrEqualTo(100)) {
    errors.feesPercent = "A soma de impostos e taxas deve ser menor que 100%.";
  }

  const validateVariation = (key: "pessimisticPercent" | "optimisticPercent", value: string) => {
    const normalized = normalizeDecimalInput(value);
    if (!/^-?\d+(?:[.,]\d{1,2})?$/.test(value.trim()) || d(normalized).lessThan(-90) || d(normalized).greaterThan(500)) {
      errors[key] = "Use uma variação entre −90% e +500%.";
    }
  };
  validateVariation("pessimisticPercent", input.pessimisticPercent);
  validateVariation("optimisticPercent", input.optimisticPercent);

  if (!input.operationStartDate) errors.operationStartDate = "Informe a data de início.";
  else if (input.operationStartDate < todayIso()) errors.operationStartDate = "A data de início deve ser hoje ou uma data futura.";
  if (input.name.trim().length > 80) errors.name = "Use no máximo 80 caracteres.";
  if (input.otherCostsDescription.length > 120) errors.otherCostsDescription = "Use no máximo 120 caracteres.";
  return errors;
}

function addDaysToIso(iso: string, days: number) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function calculateSimulation(input: SimulationInput): CalculationResult {
  const errors = validateSimulation(input);
  if (Object.keys(errors).length) throw new Error("INVALID_INPUT");

  const investment = Object.values(input.initialCosts).reduce(
    (total, value) => total.plus(d(normalizeDecimalInput(value || "0"))),
    new Decimal(0),
  );
  const price = d(normalizeDecimalInput(input.averagePrice));
  const quantity = d(input.monthlyQuantity);
  const variableCost = d(normalizeDecimalInput(input.variableCost || "0"));
  const fixedExpenses = d(normalizeDecimalInput(input.fixedExpenses || "0"));
  const maintenance = d(normalizeDecimalInput(input.maintenanceReserve || "0"));
  const desiredPaybackMonths = d(input.desiredPaybackMonths);
  const totalPercentage = d(normalizeDecimalInput(input.taxesPercent || "0"))
    .plus(d(normalizeDecimalInput(input.feesPercent || "0")))
    .dividedBy(100);
  const taxesAndFees = price.times(totalPercentage);
  const netRevenue = price.minus(taxesAndFees);
  const margin = netRevenue.minus(variableCost);

  const definitions: Array<[ScenarioKind, string, Decimal]> = [
    ["pessimistic", "Pessimista", d(normalizeDecimalInput(input.pessimisticPercent)).dividedBy(100)],
    ["probable", "Provável", new Decimal(0)],
    ["optimistic", "Otimista", d(normalizeDecimalInput(input.optimisticPercent)).dividedBy(100)],
  ];

  const scenarios = Object.fromEntries(
    definitions.map(([kind, label, adjustment]) => {
      const scenarioQuantity = quantity.times(new Decimal(1).plus(adjustment));
      const monthlyNet = margin.times(scenarioQuantity).minus(fixedExpenses).minus(maintenance);
      const balances = Array.from({ length: 61 }, (_, month) => ({
        month,
        value: canonical(investment.negated().plus(monthlyNet.times(month))),
      }));
      const finite = monthlyNet.greaterThan(0);
      const averageNet = finite ? monthlyNet.dividedBy(scenarioQuantity) : null;
      const exactSales = finite && averageNet?.greaterThan(0) ? investment.dividedBy(averageNet) : null;
      const months = finite ? investment.dividedBy(monthlyNet) : null;
      const exactDays = months ? months.times("30.44") : null;
      const displayedDays = exactDays ? exactDays.toDecimalPlaces(0, Decimal.ROUND_HALF_UP).toNumber() : null;
      const recoveryDate = displayedDays === null ? null : addDaysToIso(input.operationStartDate, displayedDays);
      const status: RecoveryStatus = !finite || !averageNet?.greaterThan(0)
        ? "no-finite-recovery"
        : months!.greaterThan(60)
          ? "outside-horizon"
          : "recovered";

      const result: ScenarioResult = {
        kind,
        label,
        adjustmentPercent: canonical(adjustment.times(100)),
        quantity: canonical(scenarioQuantity),
        taxesAndFeesPerSale: canonical(taxesAndFees),
        netRevenuePerSale: canonical(netRevenue),
        marginPerSale: canonical(margin),
        monthlyNetResult: canonical(monthlyNet),
        averageNetPerSale: averageNet ? canonical(averageNet) : null,
        exactSalesNeeded: exactSales ? canonical(exactSales) : null,
        displayedSalesNeeded: exactSales ? exactSales.ceil().toFixed(0) : null,
        exactMonths: months ? canonical(months) : null,
        displayedMonths: months ? months.toDecimalPlaces(1, Decimal.ROUND_HALF_UP).toFixed(1) : null,
        exactDays: exactDays ? canonical(exactDays) : null,
        displayedDays,
        recoveryDate,
        status,
        balances,
      };
      return [kind, result];
    }),
  ) as Record<ScenarioKind, ScenarioResult>;

  const probable = scenarios.probable;
  const requiredMonthlyNetResult = investment.dividedBy(desiredPaybackMonths);
  const exactQuantityForPayback = margin.greaterThan(0)
    ? requiredMonthlyNetResult.plus(fixedExpenses).plus(maintenance).dividedBy(margin)
    : null;
  const displayedQuantityForPayback = exactQuantityForPayback?.ceil() ?? null;
  const monthlyRevenueForPayback = displayedQuantityForPayback?.times(price) ?? null;
  const exactSuggestedPriceForPayback = requiredMonthlyNetResult
    .plus(fixedExpenses)
    .plus(maintenance)
    .plus(variableCost.times(quantity))
    .dividedBy(quantity.times(new Decimal(1).minus(totalPercentage)));
  const displayedSuggestedPriceForPayback = exactSuggestedPriceForPayback.toDecimalPlaces(2, Decimal.ROUND_CEIL);
  const recoveryTargets = Array.from({ length: 60 }, (_, index) => {
    const month = index + 1;
    const requiredMonthlyNetResult = investment.dividedBy(month);
    const exactMonthlyQuantity = margin.greaterThan(0)
      ? requiredMonthlyNetResult.plus(fixedExpenses).plus(maintenance).dividedBy(margin)
      : null;
    const displayedMonthlyQuantity = exactMonthlyQuantity?.ceil() ?? null;
    const requiredMonthlyRevenue = displayedMonthlyQuantity?.times(price) ?? null;
    return {
      month,
      requiredMonthlyNetResult: canonical(requiredMonthlyNetResult),
      exactMonthlyQuantity: exactMonthlyQuantity ? canonical(exactMonthlyQuantity) : null,
      displayedMonthlyQuantity: displayedMonthlyQuantity ? canonical(displayedMonthlyQuantity) : null,
      requiredMonthlyRevenue: requiredMonthlyRevenue ? canonical(requiredMonthlyRevenue) : null,
    };
  });

  return {
    initialInvestment: canonical(investment),
    totalPercentage: canonical(totalPercentage.times(100)),
    decision: {
      desiredPaybackMonths: canonical(desiredPaybackMonths),
      requiredMonthlyNetResult: canonical(requiredMonthlyNetResult),
      exactQuantityForPayback: exactQuantityForPayback ? canonical(exactQuantityForPayback) : null,
      displayedQuantityForPayback: displayedQuantityForPayback ? canonical(displayedQuantityForPayback) : null,
      monthlyRevenueForPayback: monthlyRevenueForPayback ? canonical(monthlyRevenueForPayback) : null,
      exactSuggestedPriceForPayback: canonical(exactSuggestedPriceForPayback),
      displayedSuggestedPriceForPayback: displayedSuggestedPriceForPayback.toFixed(2),
      paybackTargetMet: probable.exactMonths !== null && d(probable.exactMonths).lessThanOrEqualTo(desiredPaybackMonths),
    },
    recoveryTargets,
    scenarios,
  };
}
