"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  calculateSimulation,
  createEmptyInput,
  normalizeDecimalInput,
  type CalculationResult,
  type MoneyFields,
  type ScenarioKind,
  type SimulationInput,
  type ValidationErrors,
  validateSimulation,
} from "@/src/domain/calculator";
import {
  clearDraft,
  deleteSimulation,
  duplicateSimulation,
  listSimulations,
  loadDraft,
  saveDraft,
  saveSimulation,
  SIMULATION_LIMIT,
  type SavedSimulation,
} from "@/src/infrastructure/simulationRepository";

const moneyFields: Array<[keyof MoneyFields, string, string]> = [
  ["equipment", "Equipamento", "Máquina, equipamento ou ferramenta"],
  ["shipping", "Frete", "Transporte e entrega"],
  ["installation", "Instalação", "Montagem e instalação"],
  ["accessories", "Acessórios", "Itens necessários para operar"],
  ["training", "Treinamento", "Capacitação inicial"],
  ["renovation", "Pequena reforma", "Adequação associada"],
  ["initialStock", "Estoque inicial", "Materiais para começar"],
  ["otherInitial", "Outros custos iniciais", "Outro gasto necessário"],
];

const scenarioOrder: ScenarioKind[] = ["pessimistic", "probable", "optimistic"];

function brl(value: string | number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value));
}

function decimal(value: string, places = 2) {
  return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: places }).format(Number(value));
}

function monthYear(iso: string | null) {
  if (!iso) return "—";
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, day)));
}

function friendlyDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(new Date(`${iso}T12:00:00`));
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  return text ? <p className="field-error" id={id}>{text}</p> : null;
}

function MoneyInput({
  id, label, hint, value, error, onChange,
}: { id: string; label: string; hint?: string; value: string; error?: string; onChange: (value: string) => void }) {
  const errorId = `${id}-error`;
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      {hint && <small>{hint}</small>}
      <div className="money-control"><span>R$</span><input id={id} inputMode="decimal" value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} placeholder="0,00" /></div>
      <ErrorText id={errorId} text={error} />
    </label>
  );
}

function BalanceChart({ result }: { result: CalculationResult }) {
  const width = 760;
  const height = 250;
  const padding = 30;
  const allValues = scenarioOrder.flatMap((kind) => result.scenarios[kind].balances.map((point) => Number(point.value)));
  const min = Math.min(...allValues, 0);
  const max = Math.max(...allValues, 0);
  const span = max - min || 1;
  const x = (month: number) => padding + (month / 60) * (width - padding * 2);
  const y = (value: number) => padding + ((max - value) / span) * (height - padding * 2);
  const colors: Record<ScenarioKind, string> = { pessimistic: "#ba4a3b", probable: "#185f4b", optimistic: "#3563a6" };
  const dashes: Record<ScenarioKind, string> = { pessimistic: "8 5", probable: "", optimistic: "2 5" };
  return (
    <div className="chart-wrap">
      <svg className="balance-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="chart-title chart-description">
        <title id="chart-title">Evolução do saldo acumulado</title>
        <desc id="chart-description">Linhas dos cenários pessimista, provável e otimista entre o mês zero e o mês sessenta. A linha horizontal marca saldo zero.</desc>
        <line x1={padding} x2={width - padding} y1={y(0)} y2={y(0)} className="zero-line" />
        {scenarioOrder.map((kind) => {
          const scenario = result.scenarios[kind];
          const points = scenario.balances.map((point) => `${x(point.month)},${y(Number(point.value))}`).join(" ");
          return <polyline key={kind} points={points} fill="none" stroke={colors[kind]} strokeWidth={kind === "probable" ? 4 : 3} strokeDasharray={dashes[kind]} />;
        })}
        <text x={padding} y={height - 6}>Mês 0</text>
        <text x={width - padding - 46} y={height - 6}>Mês 60</text>
        <text x={padding + 4} y={Math.max(14, y(0) - 7)}>Saldo zero</text>
      </svg>
      <div className="chart-legend" aria-hidden="true">
        <span className="legend pessimistic">Pessimista</span>
        <span className="legend probable">Provável</span>
        <span className="legend optimistic">Otimista</span>
      </div>
    </div>
  );
}

export default function SimulatorApp() {
  const [input, setInput] = useState<SimulationInput>(createEmptyInput);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [saved, setSaved] = useState<SavedSimulation[]>([]);
  const [current, setCurrent] = useState<SavedSimulation | undefined>();
  const [notice, setNotice] = useState("");
  const [showAllMonths, setShowAllMonths] = useState(false);
  const [showAllRecoveryTargets, setShowAllRecoveryTargets] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [ready, setReady] = useState(false);
  const resultsRef = useRef<HTMLElement>(null);

  const refresh = async () => setSaved(await listSimulations());

  useEffect(() => {
    (async () => {
      try {
        await refresh();
        const draft = await loadDraft();
        if (draft) {
          setInput(draft);
          setNotice("Seu rascunho local foi retomado.");
        }
      } catch {
        setNotice("Não foi possível acessar as simulações salvas neste dispositivo.");
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(async () => {
      if (Object.keys(validateSimulation(input)).length === 0) {
        try { await saveDraft(input); } catch { setNotice("Não foi possível preservar o rascunho. O cálculo continua disponível."); }
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [input, ready]);

  const setField = <K extends keyof SimulationInput>(key: K, value: SimulationInput[K]) => {
    setInput((old) => ({ ...old, [key]: value }));
  };
  const setMoney = (key: keyof MoneyFields, value: string) => {
    setInput((old) => ({ ...old, initialCosts: { ...old.initialCosts, [key]: value } }));
  };

  const calculate = () => {
    const found = validateSimulation(input);
    setErrors(found);
    if (Object.keys(found).length) {
      setNotice("Revise os campos destacados antes de calcular.");
      window.setTimeout(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(), 0);
      return;
    }
    const calculated = calculateSimulation({
      ...input,
      averagePrice: normalizeDecimalInput(input.averagePrice),
    });
    setResult(calculated);
    setNotice("Projeção atualizada com os valores informados.");
    window.setTimeout(() => resultsRef.current?.focus(), 0);
  };

  const save = async () => {
    const found = validateSimulation(input);
    setErrors(found);
    if (Object.keys(found).length) return setNotice("Calcule uma simulação válida antes de salvar.");
    try {
      const record = await saveSimulation(input, current);
      setCurrent(record);
      setInput(record.input);
      await refresh();
      setNotice("Simulação salva somente neste dispositivo.");
    } catch (error) {
      setNotice(error instanceof Error && error.message === "SIMULATION_LIMIT"
        ? "O limite de 50 simulações foi atingido. Exclua uma para salvar outra."
        : "Não foi possível salvar a simulação.");
    }
  };

  const open = (simulation: SavedSimulation) => {
    setInput(simulation.input);
    setCurrent(simulation);
    setErrors({});
    setResult(calculateSimulation(simulation.input));
    setNotice(`Simulação “${simulation.name}” aberta.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const newSimulation = async () => {
    setInput(createEmptyInput());
    setCurrent(undefined);
    setResult(null);
    setErrors({});
    await clearDraft().catch(() => undefined);
    setNotice("Nova simulação iniciada.");
  };

  const probable = result?.scenarios.probable;
  const tableMonths = showAllMonths ? Array.from({ length: 61 }, (_, index) => index) : [0, 12, 24, 36, 48, 60];
  const recoveryTargetMonths = showAllRecoveryTargets
    ? Array.from({ length: 60 }, (_, index) => index + 1)
    : [1, 3, 6, 12, 18, 24, 36, 48, 60];
  const probableSummary = useMemo(() => {
    if (!probable) return "";
    if (probable.status === "no-finite-recovery") return "Com os valores informados, a operação não gera resultado líquido mensal positivo.";
    if (probable.status === "outside-horizon") return "Com os valores informados, o investimento não recuperaria o valor aplicado dentro dos 60 meses projetados.";
    return `Com os valores informados, o investimento recuperaria o valor aplicado em aproximadamente ${probable.displayedMonths?.replace(".", ",")} meses.`;
  }, [probable]);
  const goalSummary = useMemo(() => {
    if (!result) return "";
    return result.decision.paybackTargetMet
      ? "Nas condições informadas, o investimento se recuperaria dentro do prazo que você considera aceitável."
      : "Nas condições informadas, o investimento não se recuperaria dentro do prazo que você considera aceitável.";
  }, [result]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio"><span className="brand-mark">V?</span><span>Vale o Investimento?</span></a>
        <nav aria-label="Navegação principal">
          <a href="#simulador">Simulador</a>
          <a href="#simulacoes">Simulações salvas <span className="count">{saved.length}</span></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="eyebrow">Uma resposta direta para uma decisão importante</div>
        <h1>Este investimento pode atingir a sua meta?</h1>
        <p>Veja o prazo de recuperação, quanto precisa faturar por mês e qual preço por venda ou serviço ajudaria você a alcançar o lucro desejado.</p>
        <div className="trust-row">
          <span>✓ Cálculo no dispositivo</span><span>✓ Sem conta</span><span>✓ Sem enviar dados financeiros</span>
        </div>
      </section>

      <section className="workspace" id="simulador">
        <div className="section-heading">
          <div><span className="step-label">SIMULAÇÃO</span><h2>Conte um pouco sobre o investimento</h2></div>
          <button className="button ghost" type="button" onClick={newSimulation}>Nova simulação</button>
        </div>

        <div className="form-grid">
          <label className="field wide" htmlFor="name"><span>Nome da simulação <em>opcional</em></span><small>Para encontrar esta análise depois</small><input id="name" maxLength={80} value={input.name} onChange={(event) => setField("name", event.target.value)} placeholder="Ex.: Nova impressora 3D" /></label>
          <label className="field wide" htmlFor="equipment-description"><span>O que você pretende comprar?</span><small>Máquina, equipamento ou ferramenta profissional</small><input id="equipment-description" value={input.equipmentDescription} onChange={(event) => setField("equipmentDescription", event.target.value)} placeholder="Ex.: Impressora 3D profissional" /></label>
          <label className="field" htmlFor="operation-date"><span>Início esperado das vendas ou serviços</span><small>Hoje ou uma data futura</small><input id="operation-date" type="date" min={createEmptyInput().operationStartDate} value={input.operationStartDate} onChange={(event) => setField("operationStartDate", event.target.value)} aria-invalid={!!errors.operationStartDate} aria-describedby={errors.operationStartDate ? "operation-date-error" : undefined} /><ErrorText id="operation-date-error" text={errors.operationStartDate} /></label>
        </div>

        <div className="divider" />
        <div className="section-heading compact"><div><span className="step-label">1 · INVESTIMENTO INICIAL</span><h3>Quanto você precisa investir para começar?</h3><p>Inclua tudo o que for necessário antes da primeira venda ou serviço.</p></div></div>
        <div className="form-grid money-grid">
          <MoneyInput id="initial-equipment" label="Valor do equipamento" hint="Máquina, equipamento ou ferramenta" value={input.initialCosts.equipment} error={errors["initialCosts.equipment"]} onChange={(value) => setMoney("equipment", value)} />
          <ErrorText id="initial-total-error" text={errors.initialCosts} />
        </div>
        <details className="optional-costs">
          <summary>Adicionar frete, instalação e outros custos iniciais</summary>
          <div className="form-grid money-grid">
            {moneyFields.slice(1).map(([key, label, hint]) => <MoneyInput key={key} id={`initial-${key}`} label={label} hint={hint} value={input.initialCosts[key]} error={errors[`initialCosts.${key}`]} onChange={(value) => setMoney(key, value)} />)}
            <label className="field wide" htmlFor="other-description"><span>Descrição dos outros custos <em>opcional</em></span><input id="other-description" maxLength={120} value={input.otherCostsDescription} onChange={(event) => setField("otherCostsDescription", event.target.value)} placeholder="Ex.: Adequação elétrica do espaço" /><ErrorText id="other-description-error" text={errors.otherCostsDescription} /></label>
          </div>
        </details>

        <div className="divider" />
        <div className="section-heading compact"><div><span className="step-label">2 · OPERAÇÃO MENSAL</span><h3>O que você espera vender por mês?</h3><p>Use médias realistas. Você poderá comparar cenários diferentes.</p></div></div>
        <div className="form-grid money-grid">
          <MoneyInput id="average-price" label="Preço médio por venda ou serviço" value={input.averagePrice} error={errors.averagePrice} onChange={(value) => setField("averagePrice", value)} />
          <label className="field" htmlFor="monthly-quantity"><span>Quantidade mensal provável</span><small>Número inteiro de vendas ou serviços</small><input id="monthly-quantity" inputMode="numeric" value={input.monthlyQuantity} onChange={(event) => setField("monthlyQuantity", event.target.value)} placeholder="Ex.: 20" aria-invalid={!!errors.monthlyQuantity} aria-describedby={errors.monthlyQuantity ? "monthly-quantity-error" : undefined} /><ErrorText id="monthly-quantity-error" text={errors.monthlyQuantity} /></label>
          <MoneyInput id="variable-cost" label="Custo por venda ou serviço" hint="Material, insumo ou comissão variável" value={input.variableCost} error={errors.variableCost} onChange={(value) => setField("variableCost", value)} />
          <MoneyInput id="fixed-expenses" label="Despesas fixas adicionais" hint="Mensalidade, licença, contador ou tarifa fixa" value={input.fixedExpenses} error={errors.fixedExpenses} onChange={(value) => setField("fixedExpenses", value)} />
          <MoneyInput id="maintenance" label="Reserva mensal de manutenção" hint="Provisão para manutenção e desgaste" value={input.maintenanceReserve} error={errors.maintenanceReserve} onChange={(value) => setField("maintenanceReserve", value)} />
          <label className="field" htmlFor="taxes"><span>Impostos sobre a receita</span><div className="percent-control"><input id="taxes" inputMode="decimal" value={input.taxesPercent} onChange={(event) => setField("taxesPercent", event.target.value)} aria-invalid={!!errors.taxesPercent} aria-describedby={errors.taxesPercent ? "taxes-error" : undefined} /><span>%</span></div><ErrorText id="taxes-error" text={errors.taxesPercent} /></label>
          <label className="field" htmlFor="fees"><span>Taxas sobre vendas ou serviços</span><div className="percent-control"><input id="fees" inputMode="decimal" value={input.feesPercent} onChange={(event) => setField("feesPercent", event.target.value)} aria-invalid={!!errors.feesPercent} aria-describedby={errors.feesPercent ? "fees-error" : undefined} /><span>%</span></div><ErrorText id="fees-error" text={errors.feesPercent} /></label>
        </div>

        <div className="divider" />
        <div className="section-heading compact"><div><span className="step-label">3 · SEU PRAZO</span><h3>Em quanto tempo este investimento precisaria se pagar?</h3><p>Este será o critério principal para comparar a projeção, sem transformar o resultado em garantia.</p></div></div>
        <div className="form-grid goals-grid">
          <label className="field" htmlFor="desired-payback"><span>Em até quantos meses quer recuperar o investimento?</span><small>Prazo inteiro entre 1 e 60 meses</small><div className="month-control"><input id="desired-payback" inputMode="numeric" value={input.desiredPaybackMonths} onChange={(event) => setField("desiredPaybackMonths", event.target.value)} aria-invalid={!!errors.desiredPaybackMonths} aria-describedby={errors.desiredPaybackMonths ? "desired-payback-error" : undefined} /><span>meses</span></div><ErrorText id="desired-payback-error" text={errors.desiredPaybackMonths} /></label>
        </div>

        <button className="advanced-toggle" type="button" aria-expanded={showAdvanced} onClick={() => setShowAdvanced((value) => !value)}>{showAdvanced ? "Ocultar cenários" : "Ajustar cenários (opcional)"}</button>
        {showAdvanced && <div className="scenario-settings">
          <label className="field" htmlFor="pessimistic"><span>Variação pessimista</span><div className="percent-control"><input id="pessimistic" value={input.pessimisticPercent} onChange={(event) => setField("pessimisticPercent", event.target.value)} aria-invalid={!!errors.pessimisticPercent} /><span>%</span></div><ErrorText id="pessimistic-error" text={errors.pessimisticPercent} /></label>
          <label className="field" htmlFor="optimistic"><span>Variação otimista</span><div className="percent-control"><input id="optimistic" value={input.optimisticPercent} onChange={(event) => setField("optimisticPercent", event.target.value)} aria-invalid={!!errors.optimisticPercent} /><span>%</span></div><ErrorText id="optimistic-error" text={errors.optimisticPercent} /></label>
        </div>}

        <div className="action-bar">
          <div><strong>Seus dados ficam neste dispositivo.</strong><span>Nenhum valor financeiro é enviado.</span></div>
          <button className="button primary" type="button" onClick={calculate}>Ver se atinge minhas metas <span aria-hidden="true">→</span></button>
        </div>
        <p className="status-message" role="status" aria-live="polite">{notice}</p>
      </section>

      {result && probable && <section className="results" ref={resultsRef} tabIndex={-1} aria-labelledby="results-title">
        <div className="results-intro"><span className="step-label light">RESPOSTA PRINCIPAL</span><h2 id="results-title">{goalSummary}</h2><p>{probableSummary}</p></div>
        <div className={`goal-verdict ${result.decision.paybackTargetMet ? "met" : "adjust"}`}>
          <div className="goal-card current"><span>Com seu plano atual</span><strong>{brl(Number(normalizeDecimalInput(input.averagePrice)) * Number(input.monthlyQuantity))} por mês</strong><p>{decimal(input.monthlyQuantity, 0)} vendas ou serviços a {brl(normalizeDecimalInput(input.averagePrice))}</p></div>
          <div className="goal-card"><span>Para recuperar em até {result.decision.desiredPaybackMonths} meses</span><strong>{result.decision.monthlyRevenueForPayback ? brl(result.decision.monthlyRevenueForPayback) : "Não é possível com a margem atual"}</strong><p>{result.decision.displayedQuantityForPayback ? `Pelo menos ${decimal(result.decision.displayedQuantityForPayback, 0)} vendas ou serviços por mês, mantendo o preço atual` : "O preço atual não cobre o custo variável por venda ou serviço."}</p></div>
          <div className="goal-card"><span>Ou, mantendo {decimal(input.monthlyQuantity, 0)} por mês</span><strong>{brl(result.decision.displayedSuggestedPriceForPayback)} por venda ou serviço</strong><p>Preço mínimo estimado para recuperar dentro do prazo escolhido.</p></div>
        </div>
        <p className="goal-explanation">{result.decision.paybackTargetMet ? `✓ A recuperação estimada ocorre dentro de ${result.decision.desiredPaybackMonths} meses.` : `A recuperação estimada ultrapassa ${result.decision.desiredPaybackMonths} meses.`} O resultado operacional mensal estimado é {brl(probable.monthlyNetResult)}, mas ele não representa investimento já recuperado nem lucro garantido.</p>

        <div className="recovery-targets">
          <div className="panel-heading"><div><h3>Quanto precisa vender para recuperar em cada prazo?</h3><p>Mantendo o preço de {brl(normalizeDecimalInput(input.averagePrice))}, veja o faturamento mensal e a quantidade necessários para cobrir o investimento até o mês escolhido.</p></div></div>
          <div className="table-wrap">
            <table>
              <caption>Faturamento mensal necessário por prazo de recuperação</caption>
              <thead><tr><th scope="col">Recuperar em</th><th scope="col">Faturamento por mês</th><th scope="col">Vendas ou serviços por mês</th></tr></thead>
              <tbody>{recoveryTargetMonths.map((month) => {
                const target = result.recoveryTargets[month - 1];
                return <tr key={month}>
                  <th scope="row">{month} {month === 1 ? "mês" : "meses"}</th>
                  <td>{target.requiredMonthlyRevenue ? brl(target.requiredMonthlyRevenue) : "Não é possível com o preço atual"}</td>
                  <td>{target.displayedMonthlyQuantity ? decimal(target.displayedMonthlyQuantity, 0) : "Não se aplica"}</td>
                </tr>;
              })}</tbody>
            </table>
            <button className="button ghost" type="button" onClick={() => setShowAllRecoveryTargets((value) => !value)}>{showAllRecoveryTargets ? "Mostrar prazos principais" : "Ver todos os meses de 1 a 60"}</button>
          </div>
          <p className="table-note">A quantidade é arredondada para cima e já considera custos por venda, impostos, taxas, despesas fixas e reserva de manutenção informados. É uma projeção com vendas distribuídas regularmente.</p>
        </div>

        <details className="scenario-comparison">
          <summary>Comparar cenários pessimista, provável e otimista</summary>
          <div className="scenario-cards">
          {scenarioOrder.map((kind) => {
            const scenario = result.scenarios[kind];
            return <article className={`scenario-card ${kind} ${kind === "probable" ? "featured" : ""}`} key={kind}>
              <div className="scenario-title"><span>{scenario.label}</span><small>{Number(scenario.adjustmentPercent) === 0 ? "quantidade informada" : `${Number(scenario.adjustmentPercent) > 0 ? "+" : ""}${decimal(scenario.adjustmentPercent)}% em vendas`}</small></div>
              <strong className="big-number">{scenario.status === "recovered" ? `${scenario.displayedMonths?.replace(".", ",")} meses` : scenario.status === "outside-horizon" ? "Mais de 60 meses" : "Sem recuperação"}</strong>
              <p>{scenario.status === "recovered" ? `Por volta de ${monthYear(scenario.recoveryDate)}` : scenario.status === "outside-horizon" ? "Não recupera no horizonte projetado" : "O resultado mensal não é positivo"}</p>
              <dl>
                <div><dt>Vendas ou serviços necessários</dt><dd>{scenario.displayedSalesNeeded ? decimal(scenario.displayedSalesNeeded, 0) : "Não se aplica"}</dd></div>
                <div><dt>Média mensal</dt><dd>{decimal(scenario.quantity)} vendas ou serviços</dd></div>
                <div><dt>Resultado líquido mensal</dt><dd>{brl(scenario.monthlyNetResult)}</dd></div>
              </dl>
            </article>;
          })}
          </div>
        </details>

        <details className="result-panel recovery-progress">
          <summary>Ver como a recuperação evolui mês a mês</summary>
          <div className="panel-heading"><div><h3>Quanto ainda faltaria recuperar?</h3><p>A leitura abaixo usa o cenário provável, baseado na quantidade mensal que você informou.</p></div></div>
          <div className="table-wrap">
            <table>
              <caption>Evolução da recuperação no cenário provável</caption>
              <thead><tr><th scope="col">Mês</th><th scope="col">Situação estimada</th></tr></thead>
              <tbody>{tableMonths.map((month) => {
                const balance = Number(probable.balances[month].value);
                return <tr key={month}>
                  <th scope="row">{month}</th>
                  <td className={balance < 0 ? "negative" : "positive"}>{balance < 0 ? `Ainda faltariam ${brl(Math.abs(balance))} para recuperar` : balance === 0 ? "Investimento recuperado neste ponto" : `Investimento recuperado; ${brl(balance)} acumulados após a recuperação`}</td>
                </tr>;
              })}</tbody>
            </table>
            <button className="button ghost" type="button" onClick={() => setShowAllMonths((value) => !value)}>{showAllMonths ? "Mostrar pontos resumidos" : "Ver todos os meses"}</button>
          </div>
          <details className="chart-details">
            <summary>Comparar o gráfico dos três cenários</summary>
            <p>Esta comparação é opcional. A linha que cruza zero representa o momento estimado da recuperação.</p>
            <BalanceChart result={result} />
          </details>
        </details>

        <details className="memory">
          <summary>Ver memória de cálculo do cenário provável</summary>
          <dl>
            <div><dt>Investimento inicial</dt><dd>{brl(result.initialInvestment)}</dd></div>
            <div><dt>Impostos e taxas</dt><dd>{decimal(result.totalPercentage)}%</dd></div>
            <div><dt>Impostos e taxas por venda</dt><dd>{brl(probable.taxesAndFeesPerSale)}</dd></div>
            <div><dt>Receita líquida por venda</dt><dd>{brl(probable.netRevenuePerSale)}</dd></div>
            <div><dt>Margem por venda</dt><dd>{brl(probable.marginPerSale)}</dd></div>
            <div><dt>Resultado líquido mensal</dt><dd>{brl(probable.monthlyNetResult)}</dd></div>
            <div><dt>Prazo considerado aceitável</dt><dd>{result.decision.desiredPaybackMonths} meses</dd></div>
            <div><dt>Resultado mensal necessário</dt><dd>{brl(result.decision.requiredMonthlyNetResult)}</dd></div>
            <div><dt>Quantidade exata para o prazo</dt><dd>{result.decision.exactQuantityForPayback ? decimal(result.decision.exactQuantityForPayback, 8) : "Não se aplica"}</dd></div>
            <div><dt>Preço exato para o prazo</dt><dd>{brl(result.decision.exactSuggestedPriceForPayback)}</dd></div>
            <div><dt>Vendas necessárias exatas</dt><dd>{probable.exactSalesNeeded ? decimal(probable.exactSalesNeeded, 8) : "Não se aplica"}</dd></div>
            <div><dt>Meses exatos</dt><dd>{probable.exactMonths ? decimal(probable.exactMonths, 8) : "Não se aplica"}</dd></div>
            <div><dt>Dias aproximados</dt><dd>{probable.displayedDays ?? "Não se aplica"}</dd></div>
            <div><dt>Data de início</dt><dd>{friendlyDate(input.operationStartDate)}</dd></div>
          </dl>
          <p>Foi usada a média de 30,44 dias por mês e foram somados dias corridos. A projeção pressupõe distribuição regular das vendas, receitas e custos.</p>
        </details>

        <div className="result-actions"><button className="button primary" type="button" onClick={save}>{current ? "Atualizar simulação" : "Salvar neste dispositivo"}</button><button className="button secondary" type="button" onClick={() => document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" })}>Revisar valores</button></div>
        <div className="legal-notice"><strong>Importante</strong><p>Os resultados são projeções baseadas nos valores fornecidos. Custos e variações não previstos podem alterar o resultado. Esta simulação não substitui orientação contábil, financeira ou jurídica.</p></div>
      </section>}

      <section className="saved-section" id="simulacoes">
        <div className="section-heading"><div><span className="step-label">NO SEU DISPOSITIVO</span><h2>Simulações salvas</h2><p>{saved.length} de {SIMULATION_LIMIT} disponíveis.</p></div></div>
        <p className="local-warning">As simulações ficam somente neste dispositivo e podem ser perdidas se os dados do navegador forem apagados. Não há recuperação, nuvem ou cópia de segurança no MVP.</p>
        {saved.length === 0 ? <div className="empty-state"><strong>Nenhuma simulação salva ainda.</strong><p>Faça uma projeção e salve para retomá-la depois neste dispositivo.</p></div> :
          <div className="saved-list">{saved.map((simulation) => {
            let summary = "Abra para calcular";
            try {
              const scenario = calculateSimulation(simulation.input).scenarios.probable;
              summary = scenario.status === "recovered" ? `${scenario.displayedMonths?.replace(".", ",")} meses` : scenario.status === "outside-horizon" ? "Não recupera em 60 meses" : "Sem recuperação";
            } catch { /* registro antigo inválido */ }
            return <article className="saved-item" key={simulation.id}>
              <div><strong>{simulation.name}</strong><span>Alterada em {new Intl.DateTimeFormat("pt-BR").format(new Date(simulation.updatedAt))}</span></div>
              <div><small>Prazo provável</small><strong>{summary}</strong></div>
              <div className="saved-actions">
                <button type="button" onClick={() => open(simulation)}>Abrir</button>
                <button type="button" onClick={async () => {
                  const name = window.prompt("Novo nome", simulation.name);
                  if (name === null) return;
                  await saveSimulation({ ...simulation.input, name: name.slice(0, 80) }, simulation);
                  await refresh();
                }}>Renomear</button>
                <button type="button" onClick={async () => {
                  try { await duplicateSimulation(simulation); await refresh(); setNotice("Cópia criada."); }
                  catch { setNotice("Não foi possível duplicar. Verifique o limite de simulações."); }
                }}>Duplicar</button>
                <button className="danger" type="button" onClick={async () => {
                  if (!window.confirm(`Excluir “${simulation.name}”? Esta ação não pode ser desfeita.`)) return;
                  await deleteSimulation(simulation.id); await refresh();
                  if (current?.id === simulation.id) setCurrent(undefined);
                  setNotice("Simulação excluída deste dispositivo.");
                }}>Excluir</button>
              </div>
            </article>;
          })}</div>}
      </section>

      <footer><span>Vale o Investimento?</span><p>Estimativas para apoiar decisões — nunca garantias.</p></footer>
    </main>
  );
}
