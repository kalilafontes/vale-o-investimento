# Vale o Investimento?

Aplicação web para microempreendedores, profissionais autônomos e pequenos
prestadores de serviço estimarem quantas vendas ou serviços e quanto tempo
seriam necessários para recuperar a compra de um equipamento profissional.

Os cálculos são projeções condicionais, não recomendações financeiras. As
simulações ficam no dispositivo do usuário e os valores financeiros não são
enviados a serviços externos.

## Executar localmente

Requer Node.js 22.13 ou superior.

```bash
npm install
npm run dev
```

## Verificações

```bash
npm run typecheck
npm test
npm run lint
npm run build
npm run test:render
```

## Documentação

- `docs/product/prd.md`: requisitos do produto;
- `docs/product/product-spec.md`: comportamento funcional;
- `docs/product/formulas-spec.md`: regras e exemplos dos cálculos;
- `docs/technical/technical-plan.md`: plano técnico.

As revisões financeira, jurídica, de privacidade e de acessibilidade previstas
nos documentos ainda são condições para um lançamento público.
