# Descoberta do produto — Vale o Investimento?

## Status do documento

- Etapa: descoberta anterior ao PRD.
- Objetivo: organizar o entendimento inicial do problema e as incertezas que precisam ser validadas.
- Fora desta etapa: requisitos fechados, solução técnica, arquitetura, código, dependências, repositório Git, tarefas de execução e decisões de implementação.
- Regra de leitura:
  - **Fato informado**: veio diretamente da visão inicial apresentada.
  - **Hipótese**: parece plausível, mas precisa de evidência.
  - **Decisão pendente**: escolha que ainda não deve ser tratada como requisito.
  - **Recomendação provisória**: direção sugerida para orientar a descoberta, sujeita a validação.

## Visão inicial

**Fatos informados**

O produto se chamará **Vale o Investimento?** e será uma aplicação web voltada a ajudar microempreendedores e profissionais autônomos a entender em quanto tempo a compra de uma máquina, equipamento ou estrutura de negócio recuperará o dinheiro investido.

A pessoa poderá considerar:

- custos de aquisição;
- despesas recorrentes;
- preço médio de venda;
- custos por venda;
- quantidade esperada de vendas.

O resultado deverá ser apresentado como uma projeção simples e compreensível. A comunicação deve evitar depender do conhecimento de termos financeiros como payback, VPL ou TIR e privilegiar perguntas cotidianas, como: **“Em quanto tempo este investimento vai se pagar?”**

**Intenção inicial do produto**

Reduzir a dificuldade de transformar estimativas dispersas de custos e vendas em uma visão útil para decidir se uma compra merece investigação, se as premissas precisam ser revistas ou se o investimento deve ser adiado.

O produto não deve ser descrito, nesta fase, como capaz de garantir retorno, recomendar uma compra ou substituir orientação contábil ou financeira.

## Problema

### Problema central

Antes de comprar um ativo para o negócio, uma pessoa precisa comparar o dinheiro que sairá agora e ao longo do tempo com a margem que espera gerar nas vendas. Fazer essa comparação pode ser difícil quando:

- os custos estão espalhados ou são esquecidos;
- faturamento é confundido com lucro;
- despesas fixas e custos por venda são misturados;
- o volume futuro de vendas é incerto;
- a pessoa não domina conceitos ou planilhas financeiras;
- um resultado numérico não deixa claro o que ele significa para a decisão.

### Decisões que o produto pode apoiar

Estas são **hipóteses de decisões**, ainda a validar com o público:

- comprar agora, adiar ou não prosseguir;
- comparar a expectativa de retorno com a capacidade de esperar;
- entender quantas vendas seriam necessárias para recuperar o investimento;
- perceber se preço, custo ou volume esperado tornam o cenário inviável;
- identificar quais premissas merecem ser confirmadas antes da compra;
- conversar com sócios, familiares, fornecedores ou profissionais de apoio usando uma projeção organizada.

### Limite do problema

Uma projeção pode apoiar a reflexão, mas não elimina incerteza de demanda, risco operacional, sazonalidade, impostos, manutenção, financiamento, depreciação ou mudanças de mercado. Ainda não está decidido quais desses fatores pertencem ao primeiro produto.

## Público

### Principais públicos possíveis

1. **Microempreendedores com negócio em operação**
   - Avaliam a compra de uma máquina ou equipamento para aumentar capacidade, reduzir custo, melhorar qualidade ou oferecer um novo produto.
   - Podem ter dados reais de vendas e custos, ainda que incompletos.

2. **Profissionais autônomos**
   - Consideram instrumentos, equipamentos, veículos, mobiliário ou estrutura necessária para prestar serviços.
   - A unidade de receita pode ser atendimento, diária, serviço ou projeto, e não necessariamente uma “venda”.

3. **Pessoas iniciando um pequeno negócio**
   - Avaliam a primeira estrutura antes de possuir histórico próprio.
   - Dependem mais de estimativas e, portanto, estão mais expostas a projeções frágeis.

4. **Negócios informais ou em transição para formalização**
   - Podem ter pouca separação entre finanças pessoais e empresariais.
   - Podem precisar de linguagem ainda mais concreta, mas apresentam desafios adicionais de dados e contexto.

5. **Profissionais que apoiam pequenos negócios**
   - Contadores, consultores, agentes de crédito, educadores e entidades de apoio podem usar a ferramenta como recurso de conversa.
   - Não está validado se são usuários, influenciadores, distribuidores ou um público fora do MVP.

### Recomendação provisória de público inicial

Começar a descoberta com **microempreendedores e autônomos que já vendem um produto ou serviço e estão avaliando uma compra específica para um negócio existente**.

Esse recorte tende a permitir o uso de dados menos abstratos do que no caso de quem ainda não iniciou o negócio. Isso é uma hipótese de foco, não uma conclusão validada.

### Públicos que não devem ser presumidos no MVP

- empresas com análise financeira formal e múltiplos centros de custo;
- investidores avaliando aplicações financeiras;
- consumidores avaliando compras pessoais;
- pessoas buscando recomendação de crédito ou financiamento;
- novos negócios sem qualquer referência de demanda, salvo se a pesquisa demonstrar que esse é o público prioritário.

## Necessidades

### Necessidades funcionais em nível de produto

Sem definir interface ou requisitos, a descoberta sugere investigar se o público precisa:

- reunir as principais premissas da compra em um só raciocínio;
- diferenciar dinheiro recebido de dinheiro que sobra por venda ou serviço;
- incluir gastos que continuam existindo depois da compra;
- expressar uma expectativa de atividade em uma unidade que faça sentido para seu negócio;
- visualizar o tempo estimado para recuperar o valor investido;
- entender por que o resultado mudou quando uma premissa muda;
- reconhecer quando a projeção não indica recuperação do investimento;
- experimentar cenários mais conservadores e mais otimistas;
- guardar ou compartilhar o raciocínio para decidir depois.

Todos os itens acima são **necessidades candidatas**, não requisitos aprovados.

### Necessidades emocionais e de confiança

- sentir que consegue avaliar a compra sem precisar dominar finanças;
- não ser induzido a uma falsa sensação de precisão;
- entender as limitações do resultado;
- sentir controle sobre as premissas usadas;
- receber explicações sem julgamento ou linguagem excessivamente técnica;
- distinguir uma simulação educativa de uma recomendação profissional.

## Proposta de valor

### Formulação inicial

Para microempreendedores e profissionais autônomos que estão avaliando uma compra para um negócio em funcionamento, **Vale o Investimento?** transforma estimativas simples de custos e atividade em uma explicação clara de quanto a operação precisaria gerar e em quanto tempo o dinheiro investido poderia voltar, sem exigir conhecimento de finanças.

### Benefício esperado

O valor não está apenas em produzir um número. Está em:

- organizar o raciocínio;
- tornar premissas visíveis;
- traduzir o resultado em linguagem cotidiana;
- expor incertezas relevantes;
- ajudar a pessoa a fazer perguntas melhores antes de comprometer dinheiro.

### Promessas que não devem ser feitas sem validação

- “descubra se a compra dará lucro”;
- “saiba exatamente quando seu dinheiro voltará”;
- “tome a decisão certa”;
- “garanta o retorno do investimento”;
- “substitua uma análise financeira, contábil ou jurídica”.

## Hipóteses

### Hipóteses de problema

- H1. O público toma decisões de compra relevantes usando contas mentais, anotações ou estimativas incompletas.
- H2. Confundir faturamento com lucro leva a expectativas excessivamente otimistas.
- H3. As ferramentas existentes são percebidas como complexas, genéricas ou pouco explicativas.
- H4. A maior dificuldade não é a fórmula, mas identificar e estimar corretamente as entradas.
- H5. A incerteza sobre vendas futuras é mais importante para a decisão do que pequenas diferenças de cálculo.

### Hipóteses de público

- H6. Pessoas com negócio já em operação conseguem fornecer dados mais úteis e obter valor mais imediato.
- H7. Autônomos entendem melhor “serviços/atendimentos por mês” do que “quantidade de vendas”.
- H8. Segmentos distintos descrevem custos, capacidade e receita de formas diferentes.
- H9. Contadores e agentes de apoio influenciam a adoção ou a confiança, mesmo quando não operam a ferramenta.

### Hipóteses de valor e comportamento

- H10. Uma resposta em tempo — meses ou anos — é mais compreensível do que indicadores financeiros isolados.
- H11. Mostrar as premissas e a lógica aumenta a confiança mais do que apresentar somente o resultado.
- H12. Cenários ajudam a combater excesso de confiança, desde que não aumentem demais a complexidade.
- H13. A pessoa prefere uma orientação curta e progressiva a um formulário financeiro extenso.
- H14. O produto pode levar o usuário a buscar dados melhores antes de decidir, mesmo quando não fornece uma conclusão definitiva.

### Hipóteses de sustentabilidade do produto

- H15. Existe frequência ou importância suficiente nessas decisões para justificar um produto dedicado.
- H16. Há uma forma de aquisição de usuários com custo compatível com o valor gerado.
- H17. O público confia em uma ferramenta independente para apoiar uma decisão financeira relevante.
- H18. É possível criar valor sem monetizar por indicação de crédito, equipamento ou fornecedor.

### Evidências necessárias

Antes do PRD, as hipóteses mais críticas — H1, H4, H6, H10, H11 e H15 — deveriam ser investigadas por entrevistas sobre decisões reais recentes, observação dos cálculos ou registros usados e testes de compreensão com exemplos de resultado. Isso não pressupõe construir software.

## Alternativas atuais

As pessoas podem usar uma combinação de:

- cálculo mental;
- papel, caderno ou notas no celular;
- calculadora comum;
- planilhas próprias ou modelos encontrados na internet;
- conversa com contador, consultor ou pessoa de confiança;
- orientação de entidades de apoio a pequenos negócios;
- simulações oferecidas por bancos, financiadores ou fornecedores;
- comparação apenas entre preço de compra e faturamento esperado;
- decisão por intuição, urgência, recomendação de terceiros ou disponibilidade de crédito;
- adiamento da decisão por não conseguir fazer a análise.

### Questões a investigar sobre as alternativas

- Qual alternativa é usada em uma decisão real, e não apenas mencionada?
- O que funciona bem nela?
- Onde ocorre abandono ou erro?
- Quem ajuda a montar as premissas?
- Que evidência é considerada suficiente para comprar?
- Existe desconfiança sobre ferramentas ligadas a vendedores ou credores?
- Uma nova ferramenta seria melhor o bastante para mudar o comportamento atual?

## Fatos, hipóteses e decisões ainda não tomadas

### Fatos informados

- O nome do produto é **Vale o Investimento?**.
- A intenção é criar uma aplicação web.
- O foco geral são microempreendedores e profissionais autônomos.
- O caso de uso é avaliar o tempo de recuperação da compra de máquina, equipamento ou estrutura de negócio.
- As categorias iniciais de informação são aquisição, despesas recorrentes, preço médio, custos por venda e quantidade esperada de vendas.
- O produto deve gerar uma projeção simples e compreensível.
- A linguagem não deve exigir conhecimento de payback, VPL ou TIR.
- Esta etapa é exclusivamente de descoberta e anterior ao PRD.

### Hipóteses ainda sem validação

- O problema é frequente e relevante para um público suficientemente definido.
- Os dados listados são compreendidos e estão disponíveis.
- O tempo de recuperação é o principal resultado desejado.
- Uma aplicação web é o canal mais adequado no contexto real de uso.
- O público confia em inserir seus dados e interpretar a projeção.
- Um modelo simples oferece valor sem omitir fatores decisivos.
- A pessoa quer fazer a análise sozinha.
- Os públicos citados podem ser atendidos por uma mesma experiência.

### Decisões ainda não tomadas

- segmento e contexto prioritários;
- tipos de investimento incluídos e excluídos;
- unidade de tempo e horizonte da projeção;
- tratamento de impostos, financiamento, juros, manutenção, depreciação, valor residual, capital de giro e sazonalidade;
- uso de cenários ou análise de sensibilidade;
- terminologia para produto, serviço, atendimento, diária ou projeto;
- necessidade de conta, salvamento, histórico, exportação ou compartilhamento;
- modelo de negócio, preço e canais de aquisição;
- nível de personalização por setor;
- forma de comunicar incerteza e alertas;
- papel de profissionais de apoio;
- critérios de sucesso do MVP;
- limites jurídicos e textos de transparência;
- requisitos técnicos, arquitetura e tecnologias.

## Riscos

### Riscos de produto

- Resolver um problema percebido como raro, pequeno ou já bem atendido por alternativas simples.
- Tentar atender muitos setores e produzir uma experiência genérica demais.
- Pedir dados que o usuário não possui ou não sabe estimar.
- Reduzir excessivamente o modelo e omitir um fator determinante.
- Aumentar a complexidade em busca de precisão e perder o público iniciante.
- Tratar projeção como conclusão binária de “vale” ou “não vale”.
- Otimizar para o tempo de recuperação quando outra decisão é mais importante para o público.
- Confundir uma compra para aumentar capacidade com uma compra para reduzir custo; os raciocínios podem ser diferentes.

### Riscos financeiros para o usuário

- Superestimar vendas ou margem e assumir dívida que não poderá pagar.
- Ignorar capital de giro, manutenção, impostos, taxas, tempo ocioso ou custos de aprendizagem.
- Confundir retorno operacional com disponibilidade de caixa para pagar parcelas.
- Não considerar que o equipamento pode ficar obsoleto, quebrar ou ter baixo valor de revenda.
- Interpretar um resultado exato como previsão garantida.
- Tomar uma decisão relevante com dados de baixa qualidade.

### Riscos financeiros para o produto

- Público com baixa disposição ou capacidade de pagamento.
- Uso esporádico, dificultando retenção ou assinatura.
- Aquisição de usuários mais cara do que o valor capturado.
- Dependência de parcerias que criem conflito de interesse.
- Monetização por crédito ou fornecedores comprometer a confiança.

### Riscos jurídicos e regulatórios

- A comunicação ser interpretada como recomendação financeira, de investimento ou crédito.
- Publicidade ou resultados induzirem o usuário a erro.
- Coleta desnecessária de dados pessoais ou financeiros e obrigações associadas à privacidade e segurança.
- Compartilhamento de projeções expor informações comerciais sensíveis.
- Uso de exemplos, comparações ou parcerias sem transparência adequada.
- Termos, avisos e limites de responsabilidade serem insuficientes.

Esses riscos precisam de avaliação jurídica contextual antes do lançamento. Este documento não determina enquadramento legal.

### Riscos de confiança

- Resultado sem explicação ou sem rastreabilidade das premissas.
- Aparência de precisão maior do que a qualidade dos dados permite.
- Linguagem técnica, paternalista ou alarmista.
- Falta de clareza sobre quem criou a ferramenta e como ela se sustenta.
- Recomendação influenciada por fornecedor, anunciante ou credor.
- Usuário acreditar que os dados inseridos serão vendidos ou usados para oferecer crédito.
- Resultado negativo ser apresentado como julgamento sobre a capacidade do empreendedor.

### Princípios provisórios para reduzir risco

- Tornar premissas e limitações visíveis.
- Diferenciar estimativa, cenário e fato observado.
- Não prometer garantia nem dar uma ordem de compra.
- Explicar o resultado em linguagem comum.
- Solicitar somente dados necessários.
- Tratar privacidade e eventual conflito de interesse como parte central da confiança.

## Perguntas em aberto

### Sobre o problema e o comportamento atual

- Conte uma decisão recente de compra: o que estava sendo comprado, por quê e por quanto?
- Como a pessoa fez as contas naquela ocasião?
- Quais custos foram considerados e quais apareceram apenas depois?
- Quem participou ou influenciou a decisão?
- Qual foi a parte mais difícil: obter dados, calcular, interpretar ou confiar?
- O que fez a pessoa comprar, desistir ou adiar?
- Que consequências uma decisão errada trouxe ou poderia trazer?

### Sobre o público e o contexto

- Qual segmento enfrenta esse problema com maior frequência e impacto?
- O negócio já em operação deve ser uma condição do público inicial?
- Quais tipos de compra são mais comuns e comparáveis entre si?
- A decisão busca aumentar receita, reduzir custo, substituir equipamento ou iniciar uma nova oferta?
- A pessoa decide sozinha ou com contador, sócio, família ou financiador?
- Em que dispositivo e momento ela faria essa análise?
- Quais palavras usa para falar de receita, custo, margem, capacidade e retorno?

### Sobre dados e modelo mental

- O público conhece o preço médio e o custo por venda/serviço?
- Ele consegue estimar quantidade mensal com alguma base?
- Como entende despesas recorrentes causadas especificamente pela compra?
- Como diferencia gastos atuais de gastos que surgirão com o investimento?
- Parcelamento é visto como custo do investimento ou como limite mensal de caixa?
- Qual unidade de atividade serve a diferentes públicos: venda, serviço, atendimento, diária ou hora?
- Como comunicar que uma projeção depende das premissas?

### Sobre a resposta e a proposta de valor

- “Tempo para se pagar” é a resposta mais útil ou apenas a mais fácil de explicar?
- A pessoa precisa também saber o volume mínimo de vendas?
- Quais resultados são compreendidos sem explicação de um especialista?
- Um cenário único é suficiente ou incentiva excesso de confiança?
- Que variações seriam mais úteis: volume de vendas, preço, custos ou atraso no início?
- O que a pessoa faria imediatamente depois de ver o resultado?
- Qual resultado justificaria voltar, compartilhar ou recomendar a ferramenta?

### Sobre confiança e limites

- Que sinais fariam a pessoa confiar ou desconfiar da projeção?
- Ela aceitaria inserir informações comerciais? Quais dados evitaria?
- Como reagiria a um aviso de que a ferramenta não recomenda comprar?
- Quem deveria revisar a linguagem e os limites do produto?
- Há setores ou compras que deveriam ser excluídos por risco ou complexidade?
- Como possíveis parceiros ou modelos de receita afetariam a percepção de imparcialidade?

### Sobre viabilidade do produto

- Com que frequência o público avalia compras desse tipo?
- A importância de uma única decisão compensa uma baixa frequência de uso?
- Quem pagaria: usuário, entidade de apoio, contador, fornecedor ou outra parte?
- Existe disposição para pagar por uma análise mais completa?
- Quais canais já concentram pessoas no momento da decisão?
- Como medir valor antes de construir a aplicação?

## Recomendação de escopo inicial

### Recorte recomendado para validação do MVP

**Recomendação provisória:** apoiar uma única decisão de compra feita por um microempreendedor ou autônomo que já possui um negócio em operação, quando a compra pretende gerar vendas adicionais ou ampliar a capacidade de uma oferta que já tem alguma referência de preço, custo e procura.

O núcleo conceitual a validar seria:

1. registrar o valor inicial da compra;
2. registrar despesas recorrentes diretamente associadas a ela;
3. estimar quanto sobra de cada venda, serviço ou atendimento depois dos custos diretamente associados;
4. estimar o volume adicional por período;
5. explicar o tempo estimado para recuperar o valor inicial;
6. deixar claras as premissas e mostrar como uma mudança relevante afeta a projeção.

Esses itens descrevem o **problema mínimo a testar**, não uma tela, fluxo ou lista fechada de requisitos.

### Fora do recorte inicial recomendado

Até que a pesquisa indique o contrário:

- avaliação completa de abertura de um negócio;
- comparação entre aplicações financeiras;
- recomendação de empréstimos ou linhas de crédito;
- cálculo formal de VPL ou TIR como proposta principal;
- contabilidade, tributação ou planejamento financeiro completos;
- gestão contínua do negócio;
- marketplace de equipamentos;
- indicação de fornecedores;
- múltiplos investimentos interdependentes;
- projeções empresariais complexas;
- promessa ou selo de que uma compra “vale a pena”.

### Critério para avançar ao PRD

Recomenda-se criar o PRD somente depois de obter evidência suficiente de que:

- existe um segmento prioritário identificável;
- o problema ocorre em decisões reais e tem consequência relevante;
- as alternativas atuais deixam uma lacuna clara;
- o público consegue fornecer ou construir premissas mínimas;
- a forma de apresentar o resultado é compreendida corretamente;
- o recorte não omite fatores que tornem a projeção perigosamente enganosa;
- há uma hipótese plausível de adoção e sustentabilidade;
- os limites de confiança e jurídicos podem ser comunicados adequadamente.

## Perguntas que o responsável pelo produto precisa responder antes do PRD

As respostas abaixo são necessárias para transformar descoberta em direcionamento de produto. Quando ainda não houver evidência, a resposta adequada pode ser “a validar”, acompanhada do plano de pesquisa.

1. Qual será o segmento inicial, descrito por atividade, maturidade do negócio e tipo de decisão?
2. O MVP atenderá somente negócios já em operação?
3. Qual tipo de investimento estará dentro do recorte inicial e quais serão explicitamente excluídos?
4. O caso prioritário é aumentar receita, reduzir custos, substituir um ativo ou iniciar uma nova oferta?
5. Que decisões reais e recentes demonstram que o problema é relevante?
6. Como esse público resolve o problema hoje e por que mudaria de alternativa?
7. Quais dados o público realmente possui, entende e consegue estimar?
8. Qual expressão deve substituir “venda” quando o público trabalha com serviços, atendimentos, diárias ou projetos?
9. Qual é a principal resposta que o produto deve oferecer além de “em quanto tempo se paga”, se houver?
10. Um cenário único é aceitável ou o MVP precisa mostrar incerteza por meio de variações?
11. Quais fatores financeiros são indispensáveis para evitar uma projeção enganosa no caso escolhido?
12. Financiamento e parcelas estarão fora do primeiro recorte ou são parte essencial da decisão?
13. Como o produto deve explicar situações em que o investimento não se recupera nas premissas informadas?
14. O que o produto jamais deve afirmar ou recomendar?
15. Que evidência mostrará que o usuário compreendeu o resultado sem falsa precisão?
16. A análise precisa ser salva, compartilhada ou exportada no primeiro uso? Qual comportamento observado justifica isso?
17. Que dados pessoais ou comerciais seriam realmente necessários?
18. Quem revisará privacidade, avisos, publicidade e o possível enquadramento jurídico?
19. Qual modelo de sustentabilidade será investigado e como evitar conflito de interesse?
20. Qual comportamento ou resultado definirá sucesso do MVP?
21. Quais hipóteses precisam ser validadas antes de especificar requisitos?
22. Que método de descoberta será usado — entrevistas, observação de contas reais, teste de compreensão ou outro — e com quantas evidências diferentes se considerará seguro avançar?

