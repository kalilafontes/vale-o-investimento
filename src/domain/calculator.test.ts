import { describe, expect, it } from "vitest";
import { calculateSimulation, createEmptyInput, type SimulationInput, validateSimulation } from "./calculator";

function input(overrides: Partial<SimulationInput> = {}): SimulationInput {
  const base = createEmptyInput();
  return {
    ...base,
    operationStartDate: "2099-08-01",
    initialCosts: { ...base.initialCosts, equipment: "12000" },
    averagePrice: "200",
    monthlyQuantity: "20",
    variableCost: "80",
    fixedExpenses: "300",
    taxesPercent: "5",
    feesPercent: "2",
    maintenanceReserve: "100",
    desiredPaybackMonths: "24",
    ...overrides,
  };
}

describe("calculateSimulation", () => {
  it("reproduces F-001", () => {
    const result = calculateSimulation(input()).scenarios.probable;
    expect(result.monthlyNetResult).toBe("1720");
    expect(result.displayedSalesNeeded).toBe("140");
    expect(result.displayedMonths).toBe("7.0");
    expect(result.displayedDays).toBe(212);
    expect(result.status).toBe("recovered");
    expect(result.balances).toHaveLength(61);
  });

  it("handles zero and negative monthly results", () => {
    const zero = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "10000" },
      averagePrice: "100", monthlyQuantity: "10", variableCost: "60",
      fixedExpenses: "300", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "100",
    })).scenarios.probable;
    expect(zero.monthlyNetResult).toBe("0");
    expect(zero.status).toBe("no-finite-recovery");
    expect(zero.displayedSalesNeeded).toBeNull();
  });

  it("keeps fractional scenario quantities", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "5000" },
      averagePrice: "200", monthlyQuantity: "7", variableCost: "50",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.pessimistic;
    expect(result.quantity).toBe("5.6");
    expect(result.displayedSalesNeeded).toBe("34");
    expect(result.displayedMonths).toBe("6.0");
  });

  it("classifies recovery after 60 months", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "10000" },
      averagePrice: "100", monthlyQuantity: "10", variableCost: "80",
      fixedExpenses: "100", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.exactMonths).toBe("100");
    expect(result.status).toBe("outside-horizon");
    expect(result.balances[60].value).toBe("-4000");
  });

  it("treats a negative monthly result as no finite recovery", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "10000" },
      averagePrice: "100", monthlyQuantity: "10", variableCost: "60",
      fixedExpenses: "500", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "100",
    })).scenarios.probable;
    expect(result.monthlyNetResult).toBe("-200");
    expect(result.status).toBe("no-finite-recovery");
  });

  it("treats price below variable cost as no finite recovery", () => {
    const result = calculateSimulation(input({
      averagePrice: "80", variableCost: "100", monthlyQuantity: "10",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.marginPerSale).toBe("-20");
    expect(result.status).toBe("no-finite-recovery");
  });

  it("supports zero taxes and fees", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "10000" },
      averagePrice: "200", monthlyQuantity: "20", variableCost: "100",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.taxesAndFeesPerSale).toBe("0");
    expect(result.displayedSalesNeeded).toBe("100");
    expect(result.exactMonths).toBe("5");
    expect(result.displayedDays).toBe(152);
  });

  it("supports absence of fixed expenses", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "6000" },
      averagePrice: "200", monthlyQuantity: "10", variableCost: "100",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.displayedSalesNeeded).toBe("60");
    expect(result.exactMonths).toBe("6");
    expect(result.displayedDays).toBe(183);
  });

  it("keeps projecting the pessimistic scenario through month 60", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "5000" },
      averagePrice: "100", monthlyQuantity: "10", variableCost: "40",
      fixedExpenses: "350", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "100",
    })).scenarios.pessimistic;
    expect(result.monthlyNetResult).toBe("30");
    expect(result.status).toBe("outside-horizon");
    expect(result.balances[60].value).toBe("-3200");
  });

  it("reports recovery within the first month", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "500" },
      averagePrice: "200", monthlyQuantity: "10", variableCost: "50",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.displayedSalesNeeded).toBe("4");
    expect(result.displayedMonths).toBe("0.3");
    expect(result.displayedDays).toBe(10);
  });

  it("always rounds the final sales count upward", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "1000" },
      averagePrice: "300", monthlyQuantity: "1", variableCost: "0",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.exactSalesNeeded).toBe("3.333333333333333333333333333333333333333");
    expect(result.displayedSalesNeeded).toBe("4");
  });

  it("preserves precision near the approved monetary limits", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "999999999.99" },
      averagePrice: "999999999.99", monthlyQuantity: "1000000", variableCost: "0",
      fixedExpenses: "999999999.99", taxesPercent: "99.98", feesPercent: "0.01",
      maintenanceReserve: "999999999.99",
    })).scenarios.probable;
    expect(result.marginPerSale).toBe("99999.999999");
    expect(result.monthlyNetResult).toBe("97999999999.02");
    expect(result.displayedSalesNeeded).toBe("10205");
    expect(result.displayedDays).toBe(0);
  });

  it("classifies exactly 60 months inside the horizon", () => {
    const result = calculateSimulation(input({
      initialCosts: { ...createEmptyInput().initialCosts, equipment: "6000" },
      averagePrice: "100", monthlyQuantity: "1", variableCost: "0",
      fixedExpenses: "0", taxesPercent: "0", feesPercent: "0", maintenanceReserve: "0",
    })).scenarios.probable;
    expect(result.exactMonths).toBe("60");
    expect(result.status).toBe("recovered");
  });

  it("accepts the maximum scenario adjustment and calculates its quantity", () => {
    const result = calculateSimulation(input({ optimisticPercent: "500" })).scenarios.optimistic;
    expect(result.quantity).toBe("120");
  });

  it("calculates monthly revenue and price needed for the desired payback", () => {
    const result = calculateSimulation(input()).decision;
    expect(result.requiredMonthlyNetResult).toBe("500");
    expect(result.displayedQuantityForPayback).toBe("9");
    expect(result.monthlyRevenueForPayback).toBe("1800");
    expect(result.exactSuggestedPriceForPayback).toBe("134.4086021505376344086021505376344086022");
    expect(result.displayedSuggestedPriceForPayback).toBe("134.41");
    expect(result.paybackTargetMet).toBe(true);
  });

  it("does not suggest a finite sales quantity when the margin is not positive", () => {
    const result = calculateSimulation(input({
      averagePrice: "80", variableCost: "100", taxesPercent: "0", feesPercent: "0",
    })).decision;
    expect(result.exactQuantityForPayback).toBeNull();
    expect(result.monthlyRevenueForPayback).toBeNull();
    expect(result.displayedSuggestedPriceForPayback).toBe("145.00");
  });

  it("calculates monthly revenue needed to recover the investment by each month", () => {
    const targets = calculateSimulation(input()).recoveryTargets;
    expect(targets).toHaveLength(60);
    expect(targets[5]).toMatchObject({
      month: 6,
      requiredMonthlyNetResult: "2000",
      displayedMonthlyQuantity: "23",
      requiredMonthlyRevenue: "4600",
    });
    expect(targets[11]).toMatchObject({ month: 12, displayedMonthlyQuantity: "14", requiredMonthlyRevenue: "2800" });
    expect(targets[23]).toMatchObject({ month: 24, displayedMonthlyQuantity: "9", requiredMonthlyRevenue: "1800" });
    expect(targets[59]).toMatchObject({ month: 60, displayedMonthlyQuantity: "6", requiredMonthlyRevenue: "1200" });
  });

  it("marks recovery-by-month sales targets as unavailable with non-positive margin", () => {
    const target = calculateSimulation(input({
      averagePrice: "80", variableCost: "100", taxesPercent: "0", feesPercent: "0",
    })).recoveryTargets[11];
    expect(target.requiredMonthlyRevenue).toBeNull();
    expect(target.displayedMonthlyQuantity).toBeNull();
  });
});

describe("validateSimulation", () => {
  it("rejects invalid limits", () => {
    const errors = validateSimulation(input({
      monthlyQuantity: "10.5",
      taxesPercent: "99.99",
      feesPercent: "0.01",
      operationStartDate: "2000-01-01",
    }));
    expect(errors.monthlyQuantity).toBeTruthy();
    expect(errors.feesPercent).toBeTruthy();
    expect(errors.operationStartDate).toBe("A data de início deve ser hoje ou uma data futura.");
  });

  it("rejects monetary values with more than two decimal places", () => {
    expect(validateSimulation(input({ averagePrice: "10.001" })).averagePrice).toBeTruthy();
  });

  it("rejects scenario variation above the approved maximum", () => {
    expect(validateSimulation(input({ optimisticPercent: "500.01" })).optimisticPercent).toBeTruthy();
  });

  it("accepts a combined percentage of 99.99%", () => {
    const errors = validateSimulation(input({ taxesPercent: "99.98", feesPercent: "0.01" }));
    expect(errors.taxesPercent).toBeUndefined();
    expect(errors.feesPercent).toBeUndefined();
  });

  it("rejects zero investment and values above approved limits", () => {
    expect(validateSimulation(input({ initialCosts: createEmptyInput().initialCosts })).initialCosts).toBeTruthy();
    expect(validateSimulation(input({ monthlyQuantity: "1000001" })).monthlyQuantity).toBeTruthy();
    expect(validateSimulation(input({ name: "x".repeat(81) })).name).toBeTruthy();
    expect(validateSimulation(input({ otherCostsDescription: "x".repeat(121) })).otherCostsDescription).toBeTruthy();
  });

  it("requires a valid decision horizon", () => {
    expect(validateSimulation(input({ desiredPaybackMonths: "0" })).desiredPaybackMonths).toBeTruthy();
    expect(validateSimulation(input({ desiredPaybackMonths: "60.5" })).desiredPaybackMonths).toBeTruthy();
  });
});
