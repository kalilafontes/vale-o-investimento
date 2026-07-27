# Especificação de fórmulas — Vale o Investimento?

## Controle do documento

- **Versão:** 0.2
- **Status:** regras de produto aprovadas, pendentes de revisão por contador ou profissional financeiro
- **Documentos relacionados:** `docs/product/prd.md` e `docs/product/product-spec.md`
- **Escopo:** fórmulas do MVP, sem decisões de implementação

## 1. Objetivo e limites

Esta especificação define como transformar os valores fornecidos pelo usuário em projeções mensais para três cenários: pessimista, provável e otimista.

Ela responde:

- quantas vendas ou serviços realizados seriam necessários para recuperar o investimento inicial;
- em quantos meses isso poderia ocorrer;
- em que mês e ano a recuperação seria esperada;
- como o saldo acumulado evoluiria por até 60 meses.
- qual quantidade e faturamento mensais seriam necessários para recuperar o investimento em um prazo escolhido;
- qual preço mínimo seria necessário para recuperar nesse prazo mantendo a quantidade informada;
- se o prazo máximo considerado aceitável seria atingido no cenário provável.

### Limites aprovados

- O investimento inicial é considerado pago integralmente no início.
- Financiamento, juros e parcelas não entram no MVP.
- As vendas, receitas e custos são distribuídos regularmente no tempo.
- O modelo usa médias mensais, não o calendário real de cada venda.
- A projeção termina em 60 meses.
- Resultados são estimativas condicionais, não garantias ou recomendações.
- A quantidade provável informada é inteira, mas cenários podem produzir médias decimais.
- A revisão das fórmulas por contador ou profissional financeiro é obrigatória antes do lançamento público.

## 2. Glossário de variáveis

| Símbolo | Nome | Unidade | Regra |
|---|---|---:|---|
| `E` | Equipamento | moeda | Custo inicial, maior ou igual a zero |
| `F` | Frete | moeda | Custo inicial, maior ou igual a zero |
| `I` | Instalação | moeda | Custo inicial, maior ou igual a zero |
| `A` | Acessórios | moeda | Custo inicial, maior ou igual a zero |
| `T` | Treinamento | moeda | Custo inicial, maior ou igual a zero |
| `R` | Reforma | moeda | Custo inicial, maior ou igual a zero |
| `S` | Estoque inicial | moeda | Custo inicial, maior ou igual a zero |
| `O` | Outros custos iniciais | moeda | Custo inicial, maior ou igual a zero |
| `VI` | Investimento inicial | moeda | Soma dos custos iniciais |
| `P` | Preço médio | moeda por venda ou serviço | Maior que zero |
| `q` | Quantidade provável mensal | vendas ou serviços por mês | Inteiro maior que zero |
| `CV` | Custo variável | moeda por venda ou serviço | Maior ou igual a zero |
| `DF` | Despesas fixas adicionais | moeda por mês | Maior ou igual a zero |
| `RM` | Reserva de manutenção | moeda por mês | Maior ou igual a zero |
| `i` | Impostos sobre a receita | percentual | Opcional; inicia em zero |
| `t` | Taxas sobre vendas ou serviços | percentual | Opcional; inicia em zero |
| `p_total` | Percentual total | proporção | `(i + t) / 100` |
| `ITV` | Impostos e taxas por venda | moeda por venda ou serviço | `P × p_total` |
| `RLV` | Receita líquida por venda | moeda por venda ou serviço | `P − ITV` |
| `MV` | Margem por venda | moeda por venda ou serviço | `P − ITV − CV` |
| `a_s` | Ajuste do cenário | proporção | Padrões: −0,20; 0; +0,20 |
| `q_s` | Quantidade média do cenário | vendas ou serviços por mês | `q × (1 + a_s)` |
| `RLM_s` | Resultado líquido mensal do cenário | moeda por mês | `(MV × q_s) − DF − RM` |
| `RMSV_s` | Resultado líquido médio por venda | moeda por venda ou serviço | `RLM_s / q_s` |
| `VNE_s` | Vendas necessárias exatas | vendas ou serviços | `VI / RMSV_s` |
| `VNX_s` | Vendas necessárias exibidas | vendas ou serviços | Teto de `VNE_s` |
| `ME_s` | Meses exatos | meses | `VI / RLM_s` |
| `DA_s` | Dias aproximados | dias | `ME_s × 30,44` |
| `D0` | Data de início da operação | data | Obrigatória |
| `DR_s` | Data aproximada de recuperação | data | `D0 + DA_s` |
| `SA_s(m)` | Saldo acumulado ao fim do mês `m` | moeda | `−VI + RLM_s × m` |

O sufixo `_s` indica que o valor deve ser calculado separadamente para cada cenário.

## 3. Ordem completa dos cálculos

Para cada simulação:

1. Validar as entradas.
2. Somar os custos iniciais para obter `VI`.
3. Somar impostos e taxas percentuais.
4. Converter o percentual total em proporção.
5. Calcular impostos e taxas por venda.
6. Calcular receita líquida por venda.
7. Calcular margem por venda.
8. Para cada cenário:
   1. calcular a quantidade média mensal;
   2. calcular o resultado líquido mensal;
   3. verificar inviabilidade matemática;
   4. calcular o resultado líquido médio por venda;
   5. calcular vendas necessárias exatas;
   6. arredondar vendas necessárias para cima;
   7. calcular meses exatos;
   8. calcular dias aproximados;
   9. calcular a data aproximada;
   10. calcular o saldo acumulado mensal até a recuperação ou o mês 60;
   11. classificar o resultado em “recupera em até 60 meses”, “não recupera em 60 meses” ou “não existe quantidade finita nas condições informadas”.

## 4. Fórmulas matemáticas

### 4.1 Investimento inicial

```text
VI = E + F + I + A + T + R + S + O
```

### 4.2 Impostos e taxas

```text
p_total = (i + t) / 100
ITV = P × p_total
RLV = P − ITV
```

Valores fixos como mensalidade, licença, contador ou tarifa fixa não entram em `i` ou `t`; entram em `DF`.

### 4.3 Margem por venda ou serviço

```text
MV = P − ITV − CV
```

Equivalente:

```text
MV = RLV − CV
```

### 4.4 Quantidade por cenário

```text
q_s = q × (1 + a_s)
```

Padrões:

```text
q_pessimista = q × 0,80
q_provável   = q
q_otimista   = q × 1,20
```

### 4.5 Resultado líquido mensal

```text
RLM_s = (MV × q_s) − DF − RM
```

### 4.6 Resultado líquido médio por venda

Somente quando `q_s > 0`:

```text
RMSV_s = RLM_s / q_s
```

### 4.7 Vendas necessárias

Somente quando `RLM_s > 0` e `RMSV_s > 0`:

```text
VNE_s = VI / RMSV_s
VNX_s = arredondar_para_cima(VNE_s)
```

### 4.8 Prazo

Somente quando `RLM_s > 0`:

```text
ME_s = VI / RLM_s
DA_s = ME_s × 30,44
DR_s = D0 + DA_s
```

### 4.9 Identidade de conferência

Sem arredondar:

```text
VNE_s / q_s = ME_s
```

Essa igualdade deve ser preservada na memória de cálculo. `VNX_s / q_s` pode ser maior que `ME_s`, pois `VNX_s` é arredondado para uma venda inteira.

## 5. Regras de validação

### Obrigatórios

- Data de início da operação.
- Pelo menos um custo inicial positivo.
- Investimento inicial total maior que zero.
- Preço médio maior que zero.
- Quantidade provável mensal inteira e maior que zero.
- Nome da simulação, quando informado, entre 1 e 80 caracteres.

### Valores não negativos

- Todas as categorias de custo inicial.
- Custo variável por venda ou serviço.
- Despesas fixas adicionais.
- Reserva mensal de manutenção.
- Impostos.
- Taxas.

Todo valor monetário deve estar entre `0,00` e `999.999.999,99`, com no máximo duas casas decimais. O investimento inicial total também não pode ultrapassar `999.999.999,99`.

### Percentuais

```text
i ≥ 0
t ≥ 0
i ≤ 99,99
t ≤ 99,99
i + t < 100
```

Impostos e taxas são opcionais, começam em zero e aceitam até duas casas decimais.

### Quantidade

- A quantidade provável informada deve ser inteira.
- A quantidade provável deve estar entre `1` e `1.000.000`.
- A quantidade calculada de um cenário pode ser decimal.
- Percentuais personalizados não podem produzir quantidade de cenário menor ou igual a zero.

### Variações de cenário

- Mínimo: `−90%`.
- Máximo: `+500%`.
- Até duas casas decimais.

### Outros custos

- “Outros custos iniciais” é um único campo monetário.
- “Descrição dos outros custos” é opcional e aceita até 120 caracteres.
- A descrição não altera o cálculo.

### Consistência

- Não calcular resultado com entrada obrigatória ausente ou inválida.
- Não tratar valores fixos como percentuais.
- Não arredondar valores intermediários.
- A data de início deve ser a data atual ou futura.
- Mensagem para data inválida: “A data de início deve ser hoje ou uma data futura.”

## 6. Regras de arredondamento

### Cálculos

- Aceitar entradas monetárias com no máximo duas casas decimais.
- Não arredondar `p_total`, `ITV`, `RLV`, `MV`, `q_s`, `RLM_s`, `RMSV_s`, `VNE_s`, `ME_s` ou `DA_s` durante a cadeia de cálculo.
- Usar os valores sem arredondamento nos cálculos subsequentes.
- Não reutilizar valores formatados nos cálculos.
- A representação técnica dos valores monetários será definida no plano técnico e deverá evitar erros perceptíveis de ponto flutuante.

### Exibição

- `VNX_s`: sempre arredondar `VNE_s` para cima até o próximo inteiro.
- `ME_s`: exibir uma casa decimal no resumo.
- Memória de cálculo: pode exibir maior precisão suficiente para conferência.
- `DA_s`: calcular com `ME_s × 30,44` sem arredondamento.
- Dias complementares: arredondar `DA_s` para o inteiro mais próximo, sem usar teto sistemático.
- Em empate exato terminado em `0,5`, arredondar para o inteiro seguinte.
- Data principal: exibir somente mês e ano.
- Valores monetários: exibir duas casas decimais.
- Percentuais: exibir até duas casas decimais.

Exemplo:

```text
ME = 14,27
DA = 14,27 × 30,44 = 434,3788
Resumo = aproximadamente 14,3 meses
Complemento = aproximadamente 434 dias
```

O valor em meses é a referência principal.

### Adição à data

```text
dias_exibidos_s = arredondar_ao_inteiro_mais_próximo(DA_s)
DR_s = D0 + dias_exibidos_s em dias corridos
```

- Não considerar dias úteis, feriados ou calendário comercial.
- A data representa uma aproximação.
- A interface principal mostra somente mês e ano.
- A data de início é obrigatória, inicia sugerida com a data atual e não pode ser anterior a ela.
- A data representa o início esperado da geração de vendas ou serviços.
- Análises retrospectivas ficam fora do MVP.

## 7. Cálculo dos cenários

Cada cenário altera somente a quantidade média mensal:

| Cenário | Ajuste padrão | Quantidade |
|---|---:|---:|
| Pessimista | −20% | `q × 0,80` |
| Provável | 0% | `q` |
| Otimista | +20% | `q × 1,20` |

Os percentuais pessimista e otimista podem ser alterados. A configuração é opcional.

Preço, impostos, taxas, custo variável, despesas fixas, manutenção e investimento inicial permanecem iguais entre cenários.

A reserva de manutenção:

- é um valor mensal iniciado em zero;
- não é percentual nem custo inicial;
- cobre provisão média de manutenção preventiva, corretiva, pequenas peças e desgaste;
- é subtraída em todos os meses;
- é igual nos três cenários;
- não varia automaticamente com a quantidade.

Manutenção extraordinária necessária para iniciar a operação pode entrar como custo inicial.

Uma quantidade decimal do cenário é uma média:

> Média equivalente a 5,6 vendas ou serviços por mês.

Ela não é arredondada durante o cálculo.

## 8. Cálculo do saldo acumulado

### Saldo inicial

```text
SA_s(0) = −VI
```

### Fechamento de cada mês

```text
SA_s(m) = −VI + (RLM_s × m)
```

ou, de forma recorrente:

```text
SA_s(m) = SA_s(m − 1) + RLM_s
```

### Tabela mensal

- Começa no mês zero com o investimento inicial negativo.
- Apresenta o saldo do mês zero ao mês 60, inclusive.
- A recuperação fracionária pode ocorrer entre dois fechamentos mensais.
- O resumo usa `ME_s`; a tabela mensal usa fechamentos inteiros.

### Apresentação aprovada

- Gráfico de linha.
- Linha de referência em zero.
- Indicação visual do ponto aproximado de recuperação.
- Resumo textual.
- Tabela acessível com mês e saldo acumulado.
- Sinais de valor negativo e positivo que não dependam apenas de cor.
- Se não houver recuperação, gráfico até o mês 60.
- Se o gráfico falhar, resultado e tabela continuam disponíveis.
- A tabela pode começar resumida, desde que haja ação acessível para consultar todos os meses.

Exemplo: se `ME_s = 3,33`, o saldo do mês 3 ainda é negativo e o saldo do mês 4 é positivo. A recuperação aproximada ocorre durante o quarto mês, não “em 4 meses” no resumo.

## 9. Tratamento de inviabilidade

### Sem quantidade finita

Se:

```text
RLM_s ≤ 0
```

ou:

```text
RMSV_s ≤ 0
```

então:

- não calcular `VNE_s`, `VNX_s`, `ME_s`, `DA_s` ou `DR_s`;
- informar que não existe quantidade finita capaz de recuperar o investimento nas condições informadas;
- explicar que custos e despesas consomem todo ou mais que o resultado gerado;
- permitir revisão das entradas;
- não recomendar comprar ou não comprar.

Mensagem:

> Com os valores informados, as vendas ou serviços não geram resultado líquido mensal positivo. Nessas condições, não existe uma quantidade finita capaz de recuperar o investimento.

### Margem unitária não positiva

Se `MV ≤ 0`, aumentar a quantidade não melhora o resultado antes das despesas fixas. A memória deve destacar que cada venda ou serviço não gera margem positiva.

## 10. Tratamento do horizonte de 60 meses

### Recuperação dentro do horizonte

Se:

```text
0 < ME_s ≤ 60
```

mostrar prazo, data e vendas necessárias.

### Recuperação depois do horizonte

Se:

```text
ME_s > 60
```

as fórmulas continuam matematicamente definidas, mas o resultado principal deve informar:

> Com os valores informados, o investimento não recuperaria o valor aplicado dentro dos 60 meses projetados.

O produto:

- não apresenta a recuperação posterior como parte da projeção principal;
- mostra o saldo acumulado até o mês 60;
- pode informar na memória que o prazo matemático ultrapassa 60 meses;
- não transforma isso em recomendação.

### Limite exato

Se `ME_s = 60`, a recuperação está dentro do horizonte e ocorre no limite do período.

## 11. Memória de cálculo apresentada ao usuário

Para cada cenário, a memória deve apresentar:

1. Custos que formam o investimento inicial.
2. Investimento inicial total.
3. Preço médio.
4. Impostos e taxas percentuais.
5. Impostos e taxas por venda.
6. Receita líquida por venda.
7. Custo variável.
8. Margem por venda.
9. Quantidade média do cenário.
10. Despesas fixas adicionais.
11. Reserva mensal de manutenção.
12. Resultado líquido mensal.
13. Resultado líquido médio por venda.
14. Vendas necessárias exatas.
15. Regra de arredondamento e vendas exibidas.
16. Meses exatos.
17. Equivalência aproximada em dias.
18. Data de início utilizada.
19. Mês e ano aproximados da recuperação.
20. Informação de que foi usada a média de 30,44 dias por mês.
21. Informação de que foram somados dias corridos.
22. Informação de que a data é aproximada e exibida em mês e ano.
23. Premissa de distribuição regular das vendas, receitas e custos.
24. Descrição dos outros custos, quando preenchida.
25. Limite de 60 meses.
26. Aviso obrigatório.

Itens matematicamente inexistentes devem aparecer como “não se aplica”, acompanhados da explicação.

## 12. Exemplos numéricos completos

Todos os exemplos usam valores monetários na mesma moeda e percentuais padrão, salvo indicação contrária.

### 12.1 Investimento recuperado normalmente

**Entradas**

- `VI = 12.000`
- `P = 200`
- `i = 5%`, `t = 2%`
- `CV = 80`
- `q = 20`
- `DF = 300`
- `RM = 100`
- `D0 = 01/08/2026`
- Cenário provável

**Etapas**

```text
p_total = 0,07
ITV = 200 × 0,07 = 14
RLV = 200 − 14 = 186
MV = 200 − 14 − 80 = 106
RLM = (106 × 20) − 300 − 100 = 1.720
RMSV = 1.720 / 20 = 86
VNE = 12.000 / 86 = 139,5348837209
VNX = 140
ME = 12.000 / 1.720 = 6,9767441860
DA = 6,9767441860 × 30,44 = 212,3720930233
```

**Sem arredondamento:** 139,5348837209 vendas; 6,9767441860 meses; 212,3720930233 dias.

**Exibido:** 140 vendas ou serviços; aproximadamente 7,0 meses; aproximadamente 212 dias; por volta de março de 2027.

**Mensagem:** “Com os valores informados, o investimento recuperaria o valor aplicado em aproximadamente 7,0 meses.”

### 12.2 Resultado líquido mensal igual a zero

**Entradas:** `VI=10.000`, `P=100`, `i=t=0`, `CV=60`, `q=10`, `DF=300`, `RM=100`.

**Etapas**

```text
MV = 100 − 0 − 60 = 40
RLM = (40 × 10) − 300 − 100 = 0
RMSV = 0 / 10 = 0
```

**Sem arredondamento:** resultado mensal e resultado médio por venda iguais a zero; vendas e prazo não existem.

**Exibido:** vendas necessárias e prazo como “não se aplica”.

**Mensagem:** “Com os valores informados, as vendas ou serviços não geram resultado líquido mensal positivo. Nessas condições, não existe uma quantidade finita capaz de recuperar o investimento.”

### 12.3 Resultado líquido mensal negativo

**Entradas:** `VI=10.000`, `P=100`, `i=t=0`, `CV=60`, `q=10`, `DF=500`, `RM=100`.

**Etapas**

```text
MV = 40
RLM = (40 × 10) − 500 − 100 = −200
RMSV = −200 / 10 = −20
```

**Sem arredondamento:** `RLM=-200`, `RMSV=-20`; vendas e prazo não existem.

**Exibido:** resultado mensal negativo de 200; vendas necessárias e prazo como “não se aplica”.

**Mensagem:** a mesma mensagem de inviabilidade, com explicação de que os custos e despesas superam o valor gerado.

### 12.4 Preço menor que custo variável

**Entradas:** `VI=5.000`, `P=80`, `i=t=0`, `CV=100`, `q=10`, `DF=0`, `RM=0`.

**Etapas**

```text
MV = 80 − 0 − 100 = −20
RLM = −20 × 10 = −200
RMSV = −20
```

**Sem arredondamento:** margem de `−20` e resultado mensal de `−200`.

**Exibido:** nenhuma quantidade finita e destaque para margem por venda negativa.

**Mensagem:** “Cada venda ou serviço, com os valores informados, não gera margem positiva. Nessas condições, o investimento não pode ser recuperado pelo aumento das vendas.”

### 12.5 Impostos e taxas iguais a zero

**Entradas:** `VI=5.000`, `P=100`, `i=t=0`, `CV=40`, `q=20`, `DF=200`, `RM=0`.

**Etapas**

```text
p_total = 0
ITV = 0
RLV = 100
MV = 60
RLM = (60 × 20) − 200 = 1.000
RMSV = 1.000 / 20 = 50
VNE = 5.000 / 50 = 100
VNX = 100
ME = 5
DA = 152,2
```

**Sem arredondamento:** 100 vendas; 5 meses; 152,2 dias.

**Exibido:** 100 vendas ou serviços; aproximadamente 5,0 meses; aproximadamente 152 dias.

**Mensagem:** “Com os valores informados, o investimento recuperaria o valor aplicado em aproximadamente 5,0 meses.”

### 12.6 Ausência de despesas fixas

**Entradas:** `VI=3.000`, `P=100`, `i=10%`, `t=0`, `CV=40`, `q=10`, `DF=0`, `RM=0`.

**Etapas**

```text
ITV = 10
MV = 100 − 10 − 40 = 50
RLM = 50 × 10 = 500
RMSV = 50
VNE = 3.000 / 50 = 60
VNX = 60
ME = 6
DA = 182,64
```

**Sem arredondamento:** 60 vendas; 6 meses; 182,64 dias.

**Exibido:** 60 vendas ou serviços; aproximadamente 6,0 meses; aproximadamente 183 dias.

**Mensagem:** “Com os valores informados, o investimento recuperaria o valor aplicado em aproximadamente 6,0 meses.”

### 12.7 Cenário pessimista sem recuperação em 60 meses

**Entradas:** `VI=5.000`, `P=100`, `i=t=0`, `CV=40`, `q=10`, `DF=350`, `RM=100`, ajuste pessimista `−20%`.

**Etapas**

```text
MV = 60
q_pessimista = 10 × 0,80 = 8
RLM_pessimista = (60 × 8) − 350 − 100 = 30
RMSV_pessimista = 30 / 8 = 3,75
VNE_pessimista = 5.000 / 3,75 = 1.333,3333333333
VNX_pessimista = 1.334
ME_pessimista = 5.000 / 30 = 166,6666666667
SA_pessimista(60) = −5.000 + (30 × 60) = −3.200
```

**Sem arredondamento:** 1.333,3333333333 vendas; 166,6666666667 meses.

**Exibido:** não recupera dentro de 60 meses; saldo no mês 60 de `−3.200`.

**Mensagem:** “No cenário pessimista, o investimento não recuperaria o valor aplicado dentro dos 60 meses projetados.”

### 12.8 Recuperação dentro do primeiro mês

**Entradas:** `VI=500`, `P=200`, `i=t=0`, `CV=50`, `q=10`, `DF=0`, `RM=0`.

**Etapas**

```text
MV = 150
RLM = 1.500
RMSV = 150
VNE = 500 / 150 = 3,3333333333
VNX = 4
ME = 500 / 1.500 = 0,3333333333
DA = 10,1466666667
```

**Sem arredondamento:** 3,3333333333 vendas; 0,3333333333 mês.

**Exibido:** 4 vendas ou serviços; aproximadamente 0,3 mês; aproximadamente 10 dias.

**Mensagem:** “Com os valores informados, o investimento recuperaria o valor aplicado dentro do primeiro mês, em aproximadamente 0,3 mês.”

### 12.9 Recuperação após 60 meses

**Entradas:** `VI=10.000`, `P=100`, `i=t=0`, `CV=80`, `q=10`, `DF=100`, `RM=0`.

**Etapas**

```text
MV = 20
RLM = (20 × 10) − 100 = 100
RMSV = 10
VNE = 1.000
VNX = 1.000
ME = 100
SA(60) = −10.000 + (100 × 60) = −4.000
```

**Sem arredondamento:** 1.000 vendas; 100 meses.

**Exibido:** não recupera em 60 meses; saldo no mês 60 de `−4.000`.

**Mensagem:** “Com os valores informados, o investimento não recuperaria o valor aplicado dentro dos 60 meses projetados.”

### 12.10 Quantidade de cenário fracionada

**Entradas:** `VI=5.000`, `P=200`, `i=t=0`, `CV=50`, `q=7`, `DF=0`, `RM=0`, ajuste pessimista `−20%`.

**Etapas**

```text
MV = 150
q_pessimista = 7 × 0,80 = 5,6
RLM_pessimista = 150 × 5,6 = 840
RMSV_pessimista = 840 / 5,6 = 150
VNE_pessimista = 5.000 / 150 = 33,3333333333
VNX_pessimista = 34
ME_pessimista = 5.000 / 840 = 5,9523809524
```

**Sem arredondamento:** média de 5,6 por mês; 33,3333333333 vendas; 5,9523809524 meses.

**Exibido:** média equivalente a 5,6 vendas ou serviços por mês; 34 necessárias; aproximadamente 6,0 meses.

**Mensagem:** “No cenário pessimista, a projeção usa uma média equivalente a 5,6 vendas ou serviços por mês.”

### 12.11 Venda necessária fracionada arredondada para cima

**Entradas:** `VI=1.000`, `P=300`, `i=t=0`, `CV=0`, `q=1`, `DF=0`, `RM=0`.

**Etapas**

```text
MV = 300
RLM = 300
RMSV = 300
VNE = 1.000 / 300 = 3,3333333333
VNX = 4
ME = 3,3333333333
```

**Sem arredondamento:** 3,3333333333 vendas.

**Exibido:** 4 vendas ou serviços; aproximadamente 3,3 meses.

**Mensagem:** “A conta resulta em 3,33 vendas ou serviços; como uma realização individual não pode ser fracionada, são exibidas 4.”

### 12.12 Valores próximos aos limites máximos

**Entradas**

```text
VI = 999.999.999,99
P = 999.999.999,99
q = 1.000.000
i = 99,98%
t = 0,01%
CV = 0
DF = 999.999.999,99
RM = 999.999.999,99
```

**Etapas**

```text
p_total = 0,9999
ITV = 999.999.999,99 × 0,9999 = 999.899.999,990001
MV = 999.999.999,99 − 999.899.999,990001 = 99.999,999999
RLM = (99.999,999999 × 1.000.000)
      − 999.999.999,99
      − 999.999.999,99
    = 97.999.999.999,02
RMSV = 97.999,99999902
VNE = 10.204,0816326531
VNX = 10.205
ME = 0,0102040816326531
DA = 0,310612244898
dias exibidos = 0
```

**Sem arredondamento:** 10.204,0816326531 vendas; 0,0102040816326531 mês; 0,310612244898 dia.

**Exibido:** 10.205 vendas ou serviços; aproximadamente 0,0 mês; aproximadamente 0 dias; recuperação no mês e ano de início.

**Mensagem:** “Com os valores informados, o investimento recuperaria o valor aplicado dentro do primeiro mês.”

O caso verifica que a precisão interna não pode transformar margem positiva em zero ou alterar a classificação.

## 13. Casos extremos

| Caso | Tratamento esperado |
|---|---|
| `i=0` e `t=0` | Válido; `ITV=0` |
| `i+t=99,99%` | Válido |
| `i+t=100%` | Inválido |
| `i+t>100%` | Inválido |
| `q` decimal informado | Inválido |
| `q_s` decimal calculado | Válido; não arredondar |
| `q_s≤0` por ajuste | Inválido |
| `MV=0` | Inviável |
| `MV<0` | Inviável e destacar margem não positiva |
| `RLM=0` | Nenhuma quantidade finita |
| `RLM<0` | Nenhuma quantidade finita |
| `ME<1` | Recuperação dentro do primeiro mês |
| `ME=60` | Recuperação dentro do horizonte |
| `ME>60` | Não recupera no horizonte |
| `VNE` inteiro | Exibir o mesmo inteiro |
| `VNE` fracionado | Arredondar para cima |
| Todos os custos iniciais zero | Inválido |
| `DF=0` ou `RM=0` | Válido |
| Data anterior à data atual | Inválido; usar a mensagem aprovada |
| Valor monetário acima de `999.999.999,99` | Inválido |
| Valor monetário com três casas | Inválido |
| `q=1.000.001` | Inválido |
| Variação menor que `−90%` ou maior que `+500%` | Inválida |
| Nome com mais de 80 caracteres | Inválido |
| Descrição com mais de 120 caracteres | Inválida |
| Limpeza dos dados locais | Pode remover a simulação; fora da fórmula |

## 14. Tabela de resultados esperados para testes futuros

Os identificadores abaixo são especificações de teste, não código.

| ID | Caso | Resultado esperado |
|---|---|---|
| F-001 | Recuperação normal | `RLM=1.720`; `VNX=140`; `ME≈6,9767441860`; dias exibidos `212` |
| F-002 | Resultado zero | inviável; vendas e prazo não se aplicam |
| F-003 | Resultado negativo | `RLM=-200`; inviável |
| F-004 | Preço menor que custo | `MV=-20`; inviável |
| F-005 | Percentuais zero | `ITV=0`; `VNX=100`; `ME=5`; dias exibidos `152` |
| F-006 | Sem despesas fixas | `VNX=60`; `ME=6`; dias exibidos `183` |
| F-007 | Pessimista além de 60 meses | `ME≈166,6667`; `SA(60)=-3.200` |
| F-008 | Dentro do primeiro mês | `VNX=4`; `ME≈0,3333`; `DA≈10,1467`; dias exibidos `10` |
| F-009 | Após 60 meses | `ME=100`; `SA(60)=-4.000` |
| F-010 | Cenário com quantidade decimal | `q_s=5,6`; `VNX=34`; `ME≈5,952381` |
| F-011 | Teto das vendas | `VNE≈3,3333`; `VNX=4` |
| F-012 | Próximo aos máximos | `VNX=10.205`; `ME≈0,0102041`; dias exibidos `0` |
| F-013 | Soma percentual igual a 100% | entrada inválida |
| F-014 | Quantidade provável `10,5` | entrada inválida |
| F-015 | Recuperação em 60 meses | dentro do horizonte |
| F-016 | Ajuste produz `q_s≤0` | configuração de cenário inválida |
| F-017 | Data anterior à atual | entrada inválida; mensagem aprovada |
| F-018 | Valor monetário com três casas | entrada inválida |
| F-019 | Variação `+500%` | válida |
| F-020 | Variação acima de `+500%` | inválida |

## 14.1 Prazo aceitável, faturamento e preço

### Variáveis adicionais

| Símbolo | Nome | Unidade | Regra |
|---|---|---:|---|
| `PD` | Prazo desejado de recuperação | meses | Inteiro de 1 a 60 |
| `PR_m` | Resultado mensal necessário para recuperar até `m` | moeda por mês | `VI / m` |
| `QR_m` | Quantidade mensal exata para recuperar até `m` | vendas ou serviços | Calculada quando `MV > 0` |
| `QRX_m` | Quantidade mensal exibida para recuperar até `m` | vendas ou serviços | Teto de `QR_m` |
| `FR_m` | Faturamento mensal para recuperar até `m` | moeda por mês | Mantém o preço informado |
| `PP_m` | Preço exato para recuperar até `m` | moeda por venda ou serviço | Mantém a quantidade informada |
| `PPX_m` | Preço exibido para recuperar até `m` | moeda por venda ou serviço | Teto de `PP_m` em centavos |

### Ordem e fórmulas

Para cada prazo inteiro `m`, de 1 a 60 meses:

```text
PR_m = VI / m
QR_m = (PR_m + DF + RM) / MV
QRX_m = arredondar_para_cima(QR_m)
FR_m = QRX_m × P
PP_m = (PR_m + DF + RM + (CV × q)) / (q × (1 − p_total))
PPX_m = arredondar_para_cima_em_centavos(PP_m)
```

`QR_m`, `QRX_m` e `FR_m` somente existem quando `MV > 0`. O faturamento usa a
quantidade inteira exibida e representa o valor bruto mensal necessário,
mantendo o preço informado, para que o saldo acumulado alcance pelo menos zero
até o prazo escolhido.

O preço mantém a quantidade provável informada. Seu denominador é positivo
porque `q ≥ 1` e `p_total < 1`. O preço exibido é arredondado para cima ao
próximo centavo para não ficar abaixo do necessário após a formatação.

### Classificação do prazo

No cenário provável:

```text
meta_prazo_atingida = ME_provável ≤ PD
```

Se não existir prazo finito, `meta_prazo_atingida` é falsa. A aplicação informa
se as condições atendem ao prazo considerado aceitável, mas não transforma a
classificação em “compre” ou “não compre”.

### Exemplo completo

Entradas: `VI=12.000`, `P=200`, `q=20`, `CV=80`, `DF=300`, `RM=100`,
`i=5%`, `t=2%` e `PD=24`.

```text
p_total = 0,07
MV = 200 − (200 × 0,07) − 80 = 106
RLM_provável = (106 × 20) − 300 − 100 = 1.720
ME_provável = 12.000 / 1.720 = 6,976744186046...

PR_24 = 12.000 / 24 = 500
QR_24 = (500 + 300 + 100) / 106 = 8,490566037735...
QRX_24 = 9
FR_24 = 9 × 200 = 1.800

PP_24 = (500 + 300 + 100 + (80 × 20)) / (20 × 0,93)
PP_24 = 134,408602150537...
PPX_24 = 134,41
```

Resultado exibido:

- meta de prazo atingida, pois `6,9767... < 24`;
- pelo menos 9 vendas ou serviços e faturamento mensal de `R$ 1.800,00`,
  mantendo o preço de `R$ 200,00`;
- preço mínimo estimado de `R$ 134,41`, mantendo 20 vendas ou serviços.

Mensagem: “Nas condições informadas, o investimento se recuperaria dentro do
prazo que você considera aceitável.”

### Resultados esperados adicionais

| ID | Caso | Resultado esperado |
|---|---|---|
| F-021 | Prazo desejado de 24 meses | `QRX_24=9`; `FR_24=1.800`; `PPX_24=134,41` |
| F-022 | Margem por venda não positiva | quantidade e faturamento por prazo não se aplicam |
| F-023 | Preço com fração de centavo | `PPX_m` arredondado sempre para cima em centavos |
| F-024 | Prazo exatamente igual à meta | meta de prazo atingida |
| F-025 | Prazo inexistente | meta de prazo não atingida |
| F-026 | Recuperação em 6 meses no exemplo | `QRX_6=23`; `FR_6=4.600` |
| F-027 | Recuperação em 12 meses no exemplo | `QRX_12=14`; `FR_12=2.800` |
| F-028 | Margem não positiva | faturamento por prazo não se aplica |

## 15. Rastreabilidade com PRD e Product Spec

| Regra | PRD | Product Spec | Fórmulas Spec |
|---|---|---|---|
| Custos iniciais | 13.3 | 3.2 | 2, 4.1 |
| Impostos e taxas percentuais | 13.4; questão resolvida por esta decisão | 3.3 | 2, 4.2, 5 |
| Operação mensal | 13.4 | 3.3 | 2, 4.3–4.6 |
| Cenários | 13.5 | 4 | 7 |
| Vendas necessárias | 13.6 | 5–6 | 4.7 |
| Prazo e data | 13.6 | 5–6 | 4.8, 6 |
| Saldo acumulado | 13.6 | 6 | 8 |
| Inviabilidade | 16, RAP-10 | 6 | 9 |
| Horizonte | 13.6 | 5–6 | 10 |
| Memória de cálculo | requisito detalhado por esta decisão | 5–6 | 11 |
| Limites e precisão | 13, 16 e 20 | 3 e 8 | 5–6 |
| Gestão local e rascunho | 13.7 e 16 | 9 | não se aplica |
| Pesquisa | 17, 21 e 23 | 14 | não se aplica |
| Responsáveis e registros | 21 | 14 | 1 |
| Validação profissional | 21 | 14 | 1 |
| Prazo considerado aceitável | 13.0; RAP-00 | 2, resposta principal | 14.1 |
| Faturamento e quantidade para o prazo | RAP-00A | resposta principal | 14.1 |
| Preço mínimo estimado | RAP-00B–C | resposta principal | 14.1 |
| Faturamento necessário por prazo | RAP-00D | faturamento por prazo | 14.1 |

## 16. Separação de status

### Decisões aprovadas

- Percentuais opcionais de impostos e taxas sobre receita bruta.
- Soma dos percentuais menor que 100%.
- Fórmulas de receita líquida, margem, resultado mensal e vendas necessárias.
- Quantidade provável inteira e quantidade de cenário possivelmente decimal.
- Vendas necessárias arredondadas para cima.
- Prazo fracionário, uma casa decimal no resumo e conversão por 30,44 dias.
- Data de início obrigatória e data aproximada derivada dela.
- Exibição principal da data em mês e ano.
- Memória de cálculo e premissa de distribuição regular.
- Limites, precisão e regras de exibição.
- Dias arredondados ao inteiro mais próximo e somados como dias corridos.
- Data atual ou futura; análises retrospectivas fora do MVP.
- Campo único de outros custos e descrição opcional.
- Reserva de manutenção exclusivamente mensal.
- Saldo do mês zero ao 60 com gráfico, resumo e tabela acessível.
- Prazo aceitável de recuperação obrigatório.
- Quantidade e faturamento necessários mantendo o preço informado.
- Preço mínimo estimado mantendo a quantidade informada.
- Arredondamento conservador de quantidade inteira e preço em centavos.

### Hipóteses

- A memória proposta é compreensível.
- A conversão para meses e dias ajuda o público.
- Os valores padrão dos cenários são úteis.

### Itens futuros

- Financiamento.
- Modelos com distribuição não regular de vendas e custos.
- Horizonte superior a 60 meses.

### Ambiguidades realmente restantes

Não resta ambiguidade funcional conhecida nas fórmulas.

A representação técnica de valores monetários será decidida no plano técnico, respeitando o requisito de não produzir erros perceptíveis de ponto flutuante; isso não altera as fórmulas de produto.
