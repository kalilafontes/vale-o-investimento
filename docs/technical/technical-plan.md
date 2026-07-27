# Plano técnico — Vale o Investimento?

## Controle do documento

- **Versão:** 0.1
- **Status:** proposta técnica para aprovação
- **Escopo:** MVP web local-first
- **Fontes:** `docs/product/prd.md`, `docs/product/product-spec.md` e `docs/product/formulas-spec.md`
- **Fora deste documento:** código, instalação de dependências, criação do projeto e execução das revisões profissionais

## 1. Objetivo técnico

Construir uma aplicação web que execute integralmente no dispositivo do usuário, calcule três cenários financeiros com precisão controlada, salve simulações localmente e apresente resultados acessíveis sem transmitir os dados financeiros.

O sistema deverá:

- funcionar sem backend no MVP;
- não depender de serviço externo para cálculos;
- não exigir autenticação;
- não usar analytics ou cookies;
- preservar entradas e simulações no dispositivo;
- manter o motor de cálculo isolado da interface;
- produzir resultados determinísticos e rastreáveis;
- atender ao alvo WCAG 2.2 nível AA;
- permitir verificação automatizada das fórmulas aprovadas.

## 2. Decisões técnicas

### 2.1 Aplicação

- **Linguagem:** TypeScript em modo estrito.
- **Interface:** React.
- **Build e desenvolvimento:** Vite.
- **Modelo:** aplicação cliente, renderizada no navegador.
- **Backend:** não haverá no MVP.
- **API remota:** não haverá no MVP.
- **Roteamento:** local, limitado às jornadas da aplicação.

### 2.2 Testes

- **Testes unitários e de integração:** Vitest.
- **Testes da interface:** Testing Library.
- **Testes de jornada em navegador:** Playwright.
- **Acessibilidade automatizada:** regras automatizadas integradas aos testes de navegador, complementadas por verificação manual.

As versões exatas serão fixadas no momento de inicialização e registradas pelo gerenciador de dependências. O plano não exige versões flutuantes.

### 2.3 Persistência

- **Simulações salvas:** IndexedDB.
- **Rascunho atual:** IndexedDB.
- **Preferências não financeiras e de baixo risco:** poderão usar armazenamento simples do navegador quando justificável.
- **Cookies:** nenhum.
- **Sincronização:** nenhuma.
- **Servidor:** nenhum.

IndexedDB é escolhido por suportar dados estruturados, versionamento e evolução do formato local melhor que armazenamento apenas por pares de texto.

### 2.4 Precisão numérica

- Valores monetários entram e saem com duas casas decimais.
- O domínio não usará números binários de ponto flutuante como fonte de verdade para dinheiro ou percentuais.
- Entradas monetárias serão convertidas para representação decimal exata.
- Percentuais serão representados com precisão de duas casas.
- Resultados intermediários conservarão precisão decimal suficiente para reproduzir a Fórmulas Spec.
- Valores formatados nunca voltarão ao cálculo.
- A biblioteca ou estratégia decimal será encapsulada atrás de uma abstração do domínio.

**Decisão:** usar `decimal.js`, encapsulado no domínio.

- Criar valores a partir de texto, nunca a partir de `Number` já convertido.
- Usar precisão global de 40 algarismos significativos.
- Aplicar `ROUND_HALF_UP` aos dias e `ceil` às vendas necessárias somente nos pontos previstos.
- Persistir entradas decimais como texto canônico.
- Converter para `Number` apenas cópias destinadas ao gráfico, nunca valores que retornem ao cálculo ou à memória.
- Provar os casos `F-001` a `F-020` sem diferença perceptível.

Essa escolha é técnica e não altera as fórmulas de produto.

### 2.5 Datas

- A data de entrada será uma data civil sem horário.
- O formato persistido será `AAAA-MM-DD`.
- Validação e adição de dias evitarão conversões dependentes de horário ou horário de verão.
- A data atual será obtida no dispositivo.
- A data inicial não poderá ser anterior ao dia atual do dispositivo.
- Dias arredondados serão somados como dias corridos.
- O resultado será formatado em português brasileiro, exibindo mês e ano.

## 3. Arquitetura proposta

```text
Interface e navegação
        │
        ▼
Casos de uso da aplicação
   ├── criar/calcular simulação
   ├── salvar/abrir/renomear
   ├── duplicar/excluir
   └── recuperar/descartar rascunho
        │
        ├──────────────► Motor de domínio
        │                 ├── validação
        │                 ├── cenários
        │                 ├── fórmulas
        │                 ├── datas
        │                 └── memória de cálculo
        │
        └──────────────► Repositório local
                          ├── IndexedDB
                          ├── migrações
                          └── limite de 50 simulações
```

### Regras de dependência

- A interface depende dos casos de uso, não da persistência diretamente.
- O motor de domínio não depende de React, IndexedDB ou formatação visual.
- O repositório local implementa contratos definidos pela camada de aplicação.
- Formatação de moeda, datas e mensagens fica fora do cálculo.
- O gráfico recebe uma série pronta e não recalcula resultados.
- Testes do domínio executam sem navegador.

## 4. Organização lógica

### Domínio

Responsável por:

- tipos e limites das entradas;
- normalização de percentuais;
- cálculo do investimento inicial;
- cálculo de impostos, taxas e margem;
- geração dos três cenários;
- resultado mensal;
- vendas necessárias;
- prazo, dias e data;
- saldo dos meses 0 a 60;
- classificação de recuperação;
- memória de cálculo estruturada.

### Aplicação

Responsável por:

- coordenar criação e edição;
- aplicar regras de salvar, duplicar e excluir;
- administrar limite de 50 simulações;
- administrar rascunho;
- aplicar migrações do formato persistido;
- transformar falhas técnicas em estados compreensíveis.

### Interface

Responsável por:

- campos e validação apresentada;
- navegação da jornada;
- comparação de cenários;
- gráfico, resumo e tabela;
- memória de cálculo;
- lista de simulações;
- diálogos de confirmação;
- avisos de privacidade e limitação.

A navegação usará estado explícito da aplicação em um único documento. Não será adicionada biblioteca de roteamento no MVP. A retomada depende da persistência local, não de URLs profundas.

### Infraestrutura local

Responsável por:

- abertura e atualização do banco local;
- operações atômicas de persistência;
- leitura, gravação e exclusão;
- detecção de indisponibilidade;
- versionamento e migração;
- recuperação segura de erros.

O acesso usará a API nativa de IndexedDB atrás de um adaptador pequeno e testável. Não será adicionada biblioteca de persistência inicialmente.

## 5. Modelo de dados

### 5.1 Simulação persistida

Cada registro conterá:

- `id`: identificador local único;
- `schemaVersion`: versão do formato;
- `name`: 1 a 80 caracteres;
- `equipmentDescription`;
- `createdAt`;
- `updatedAt`;
- `operationStartDate`;
- custos iniciais;
- descrição dos outros custos;
- entradas da operação mensal;
- percentuais dos cenários;
- metadados mínimos necessários para reabrir.

Resultados calculados não serão a fonte primária de verdade. Ao reabrir, serão recalculados com as entradas e a versão compatível do modelo.

### 5.2 Rascunho

Registro único contendo:

- versão do formato;
- entradas válidas já informadas;
- etapa atual;
- data da última atualização.

O rascunho:

- não entra no limite de 50;
- é substituído pelo rascunho mais recente;
- é removido após salvar ou descartar;
- não bloqueia o cálculo se falhar.

### 5.3 Versão do formato

- Toda simulação e rascunho terão `schemaVersion`.
- Mudanças compatíveis usarão migrações progressivas.
- Migração não poderá apagar dados silenciosamente.
- Falha de migração deverá preservar o registro original e informar indisponibilidade.
- Não haverá suporte a formatos futuros desconhecidos.

## 6. Motor de cálculo

### Entrada

O motor receberá valores normalizados, ainda sem formatação:

- custos iniciais;
- preço;
- quantidade inteira provável;
- custo variável;
- despesas fixas;
- impostos;
- taxas;
- manutenção;
- ajustes de cenário;
- data de início.

### Saída

Para cada cenário:

- quantidade média;
- impostos e taxas por venda;
- receita líquida;
- margem;
- resultado líquido mensal;
- resultado médio por venda;
- vendas exatas;
- vendas exibidas;
- meses exatos;
- dias exatos;
- dias exibidos;
- data aproximada;
- saldos de 0 a 60;
- classificação;
- memória de cálculo.

### Classificações

- `RECOVERED_WITHIN_HORIZON`;
- `NOT_RECOVERED_WITHIN_60_MONTHS`;
- `NO_FINITE_RECOVERY`.

Os nomes internos poderão variar, mas os três estados precisam permanecer distintos.

### Invariantes

- Cenário provável usa a quantidade informada.
- Cenários alteram somente a quantidade.
- Quantidade calculada não é arredondada.
- Vendas finais usam teto.
- Empate de dias em `0,5` vai para o inteiro seguinte.
- Saldo contém exatamente 61 pontos: mês 0 a mês 60.
- Um resultado inviável não contém prazo ou vendas fictícias.
- Resultado após 60 meses conserva o prazo matemático apenas na memória, não como promessa principal.

## 7. Validação de entradas

### Monetários

- Intervalo: `0,00` a `999.999.999,99`.
- Até duas casas.
- Investimento inicial total maior que zero e dentro do máximo.
- Preço médio maior que zero.

### Quantidade

- Inteiro entre 1 e 1.000.000.

### Impostos e taxas

- Individualmente entre 0% e 99,99%.
- Até duas casas.
- Soma menor que 100%.

### Cenários

- Entre −90% e +500%.
- Até duas casas.
- Quantidade resultante maior que zero.

### Textos

- Nome, quando informado: 1 a 80 caracteres.
- Nome ausente ao salvar: “Simulação sem nome”.
- Descrição dos outros custos: até 120 caracteres.
- Espaços externos serão desconsiderados na validação de comprimento útil.

### Data

- Obrigatória.
- Data atual ou futura.
- Mensagem: “A data de início deve ser hoje ou uma data futura.”

### Estratégia de erros

- Validar ao sair do campo e ao avançar.
- Não depender somente de cor.
- Associar mensagem ao campo.
- Levar o foco ao primeiro erro no envio.
- Preservar os demais valores.
- Não calcular enquanto houver erro bloqueador.

## 8. Jornada técnica

### Início

- Nova simulação.
- Retomada de rascunho, se existir.
- Lista de simulações salvas.

### Edição

- Identificação.
- Custos iniciais.
- Operação mensal.
- Cenários.
- Revisão.

### Resultado

- Resumo provável em primeiro plano.
- Comparação dos três cenários.
- Gráfico e tabela.
- Memória de cálculo.
- Aviso obrigatório.

### Continuidade

- Salvar explicitamente.
- Atualizar registro existente.
- Duplicar com novo identificador.
- Excluir com confirmação.
- Voltar a editar sem descartar dados.

## 9. Persistência local

### Limite

- Máximo de 50 simulações.
- Atualização de existente permitida no limite.
- Nova ou duplicada bloqueada no limite.
- Mensagem deverá orientar a excluir uma simulação.

### Ordenação

- `updatedAt` decrescente.
- Empate resolvido de forma estável pelo identificador.

### Nome da cópia

- Acrescentar “ (cópia)”.
- Se exceder 80 caracteres, reduzir a parte original antes do sufixo.
- Não exigir unicidade de nome.

### Falhas

- Indisponibilidade da persistência não impede simulação em memória.
- Salvar deve informar sucesso ou falha.
- Falha não pode apagar a simulação em edição.
- Exclusão só atualiza a lista após confirmação da operação local.
- Rascunho falho gera aviso não bloqueador.

### Privacidade

- Nenhum dado da simulação em logs remotos.
- Nenhum dado financeiro em URLs.
- Nenhum dado financeiro em ferramentas externas de erro ou telemetria.
- Nenhum analytics ou cookie.

## 10. Saldo acumulado e visualização

### Série

- 61 pontos por cenário.
- Mês zero igual a investimento inicial negativo.
- Meses 1 a 60 conforme a fórmula aprovada.

### Gráfico

- SVG próprio, sem biblioteca de gráficos.
- Linha de zero.
- Três séries distinguíveis por mais que cor.
- Ponto aproximado de recuperação.
- Legenda textual.
- Estado sem recuperação até o mês 60.

### Tabela

- Fonte acessível equivalente ao gráfico.
- Colunas: mês e saldo por cenário.
- Estado inicial pode resumir pontos.
- Ação “Ver todos os meses” revela os 61 pontos.
- Cabeçalhos e escopo corretamente associados.

### Resiliência

- Erro no gráfico não oculta resumo ou tabela.
- Cálculo não depende da biblioteca visual.
- Formatação negativa inclui sinal e descrição compreensível.

## 11. Acessibilidade

### Alvo

WCAG 2.2 nível AA em todas as páginas e variações responsivas.

### Controles

- HTML semântico como base.
- Navegação integral por teclado.
- Foco visível e não encoberto.
- Ordem de foco previsível.
- Rótulos programáticos.
- Instruções antes da entrada quando necessárias.
- Erros vinculados aos campos.
- Regiões de status para salvamento e cálculo.
- Diálogos com foco administrado.
- Gráfico com alternativa textual e tabular.
- Contraste AA.
- Conteúdo utilizável com texto a 200%.
- Refluxo conforme WCAG 2.2.
- Alvos com dimensões compatíveis com o critério AA aplicável.
- Preferência por movimento reduzido.

### Verificação

- Análise estática.
- Auditoria automatizada em jornadas críticas.
- Testes manuais de teclado.
- Testes com leitor de tela em combinação definida no plano de QA.
- Zoom e refluxo.
- Revisão por avaliador independente antes do lançamento.

Automação: `@axe-core/playwright` nas jornadas críticas, cobrindo regras WCAG A e AA disponíveis. Automação não substitui inspeção manual.

Combinações manuais mínimas:

- Safari com VoiceOver no macOS;
- Safari com VoiceOver no iOS;
- Firefox com NVDA no Windows;
- navegação por teclado nos navegadores da matriz.

Nenhuma declaração pública de conformidade será feita antes da avaliação.

## 12. Segurança e privacidade

### Superfície reduzida

Sem backend, conta ou integração externa, o MVP reduz riscos de:

- vazamento em trânsito;
- exposição por API;
- credenciais;
- controle de acesso remoto.

### Riscos restantes

- acesso de outra pessoa ao mesmo dispositivo;
- extensões maliciosas;
- perda por limpeza de dados;
- injeção de conteúdo por textos persistidos;
- dependências comprometidas;
- publicação com cabeçalhos inadequados.

### Controles

- Tratar todo texto persistido como não confiável.
- Nunca interpretar texto do usuário como HTML.
- Política de segurança de conteúdo compatível com a aplicação.
- Dependências mínimas e auditadas.
- Sem scripts remotos.
- Sem fontes ou recursos necessários vindos de terceiros.
- Aviso explícito sobre armazenamento local e ausência de recuperação.
- Não armazenar dados além do necessário.

## 13. Estratégia de testes

### 13.1 Domínio

Testes unitários para:

- todas as fórmulas;
- limites;
- percentuais;
- arredondamentos;
- datas;
- cenários;
- inviabilidade;
- horizonte;
- saldo.

Os casos `F-001` a `F-020` da Fórmulas Spec serão obrigatórios.

### 13.2 Propriedades e invariantes

- `VNE / q_s = ME` antes do teto.
- Saldo do mês zero é `−VI`.
- Diferença entre saldos consecutivos é `RLM`.
- Cenário não altera preço ou custos.
- Aumentar quantidade com margem positiva não reduz `RLM`.
- Valores formatados não alteram recálculo.

### 13.3 Persistência

- criar, atualizar, abrir, renomear, duplicar e excluir;
- limite de 50;
- ordenação;
- rascunho único;
- migração;
- falhas de armazenamento;
- descarte e retomada.

### 13.4 Interface

- validação acessível;
- preservação de valores;
- estados dos três resultados;
- mensagem de 60 meses;
- mensagem de inviabilidade;
- memória de cálculo;
- aviso obrigatório;
- gráfico indisponível com tabela disponível.

### 13.5 Jornadas em navegador

- nova simulação até resultado;
- salvar e reabrir;
- duplicar;
- excluir;
- retomar rascunho;
- atingir limite;
- navegar somente por teclado;
- verificar ausência de requisições com dados financeiros.

### 13.6 Critérios de bloqueio

Bloqueiam integração:

- falha de tipo;
- falha de lint;
- falha de teste;
- diferença nos resultados de referência;
- violação automática de acessibilidade classificada como séria ou crítica;
- transmissão não autorizada de dados.

## 14. Qualidade e integração contínua

Cada mudança deverá executar:

- verificação de tipos separada do build;
- análise estática;
- formatação;
- testes unitários;
- testes de integração;
- build de produção;
- subconjunto crítico de testes de navegador;
- auditoria automatizada de acessibilidade.

Testes completos de navegador poderão executar em fluxo separado se o tempo justificar, mas serão obrigatórios antes de uma versão candidata ao lançamento.

## 15. Desempenho e compatibilidade

### Metas

- Interação de cálculo percebida como imediata.
- Recalcular três cenários e 183 pontos de saldo sem bloquear a interface.
- Aplicação inicial pequena o suficiente para conexão móvel comum.
- Nenhuma dependência pesada apenas para uma função simples.

### Navegadores

Matriz inicial:

- duas versões estáveis mais recentes de Chrome e Edge em desktop;
- duas versões estáveis mais recentes de Firefox em desktop;
- duas versões estáveis mais recentes de Safari no macOS;
- duas versões principais mais recentes de Safari no iOS;
- duas versões estáveis mais recentes de Chrome no Android.

Sem pesquisa com usuários, esta matriz é uma decisão técnica baseada em suporte moderno amplo, não em evidência direta do público.

## 16. Observabilidade sem analytics

No MVP:

- não haverá métricas comportamentais;
- não haverá cookies;
- não haverá telemetria de formulários;
- não haverá serviço remoto de erro contendo dados do usuário.

Diagnóstico:

- mensagens locais compreensíveis;
- erros técnicos limitados ao console de desenvolvimento;
- suíte automatizada como principal fonte de qualidade;
- eventual coleta futura depende de nova decisão e revisão de privacidade.

## 17. Entrega e hospedagem

### Artefato

- Aplicação estática.
- Recursos empacotados e servidos pelo mesmo domínio.
- Nenhum segredo no cliente.
- Nenhuma variável sensível de ambiente.

### Hospedagem

A escolha do provedor fica para o plano de entrega. Ele deverá:

- servir HTTPS;
- permitir cabeçalhos de segurança;
- não injetar analytics ou cookies;
- suportar fallback de navegação se houver rotas;
- não receber dados financeiros além das requisições normais dos arquivos estáticos.

### Cache e atualização

- Recursos versionados poderão usar cache duradouro.
- Documento principal deverá permitir descoberta de nova versão.
- Atualização não poderá corromper simulações persistidas.

## 18. Fases de implementação

### Fase 0 — Fundação

- inicializar projeto;
- fixar versões;
- configurar tipos, lint, formatação e testes;
- definir estrutura de pastas;
- selecionar estratégia decimal;
- registrar decisões técnicas.

### Fase 1 — Domínio

- tipos de entrada;
- validações;
- motor de cálculo;
- datas;
- saldo;
- memória;
- casos `F-001` a `F-020`.

### Fase 2 — Persistência

- repositório IndexedDB;
- modelo versionado;
- rascunho;
- limite;
- operações de simulação;
- cenários de falha.

### Fase 3 — Jornada

- formulário;
- revisão;
- resultados;
- comparação;
- estados inviáveis e fora do horizonte;
- salvamento.

### Fase 4 — Visualização e acessibilidade

- gráfico;
- tabela;
- memória de cálculo;
- teclado, foco e leitores de tela;
- zoom e refluxo.

### Fase 5 — Endurecimento

- jornadas de navegador;
- segurança;
- privacidade;
- desempenho;
- compatibilidade;
- revisão interna de conteúdo.

### Fase 6 — Revisões e lançamento

- revisão financeira;
- revisão jurídica;
- revisão de privacidade;
- avaliação de acessibilidade;
- correção das ressalvas;
- registros em `docs/reviews/`;
- versão candidata;
- lançamento.

## 19. Gates

### Gate de implementação

- plano técnico aprovado;
- estratégia decimal escolhida;
- casos de fórmula transcritos como testes;
- ambiente de qualidade configurado.

### Gate de versão candidata

- todos os requisitos do MVP implementados;
- testes automatizados aprovados;
- nenhuma transmissão financeira;
- acessibilidade automatizada e manual sem bloqueadores;
- migração local validada;
- conteúdo revisado internamente.

### Gate de lançamento público

- `financial-review.md` aprovado ou aprovado com ressalvas tratadas;
- `legal-review.md` aprovado ou aprovado com ressalvas tratadas;
- `privacy-review.md` aprovado ou aprovado com ressalvas tratadas;
- `accessibility-review.md` aprovado ou aprovado com ressalvas tratadas;
- responsável técnico aprova a qualidade.

Os arquivos só serão criados quando as revisões realmente ocorrerem.

## 20. Riscos técnicos

### Precisão

**Risco:** ponto flutuante alterar centavos, teto de vendas ou classificação.

**Controle:** decimal exato, testes de limite e comparação com referências.

### Persistência

**Risco:** dados locais indisponíveis, apagados ou incompatíveis.

**Controle:** versionamento, migração, mensagens e preservação do registro original.

### Data

**Risco:** horário de verão ou fuso alterar o dia.

**Controle:** data civil sem horário e soma determinística de dias.

### Gráfico

**Risco:** visualização inacessível ou falha ocultar o resultado.

**Controle:** resumo e tabela independentes.

### Ausência de pesquisa

**Risco:** fluxo correto segundo a especificação, mas difícil de compreender ou usar.

**Controle parcial:** revisão interna, conteúdo explícito, testes de acessibilidade e possibilidade de pesquisa pós-lançamento. O risco não é eliminado.

### Dependências

**Risco:** vulnerabilidade, tamanho ou comportamento inesperado.

**Controle:** conjunto pequeno, versões fixadas, auditoria e atualização deliberada.

## 21. Decisões técnicas consolidadas

- Decimal exato: `decimal.js`, isolado no domínio.
- Navegação: estado da aplicação, sem biblioteca de roteamento.
- Gráfico: SVG próprio com tabela equivalente.
- Persistência: IndexedDB nativo por adaptador.
- Navegadores: matriz definida na seção 15.
- Acessibilidade automatizada: `@axe-core/playwright`.
- Leitores de tela: VoiceOver e NVDA nas combinações da seção 11.

### Decisão adiada sem bloquear o código

O provedor de hospedagem será escolhido antes da fase de entrega. Essa escolha não afeta o domínio, a persistência local ou as jornadas do MVP.

## 22. Rastreabilidade

| Tema | PRD | Product Spec | Fórmulas Spec | Plano técnico |
|---|---|---|---|---|
| Entradas e limites | 13 e 16 | 3 e 8 | 2, 5 e 6 | 5 e 7 |
| Cenários | 13.5 | 4 | 7 | 6 |
| Fórmulas | 13.6 e 16 | 5 e 6 | 3 e 4 | 6 e 13 |
| Datas | 13.6 | 5 e 8 | 4.8 e 6 | 2.5 e 6 |
| Saldo | 13.6 e 16 | 6 | 8 | 10 |
| Persistência | 13.7 e 16 | 9 | — | 5 e 9 |
| Privacidade | 13.8 e 20 | 11 | — | 9, 12 e 16 |
| Acessibilidade | 20 e 21 | 20 | 8 | 10 e 11 |
| Qualidade | 17, 21 e 23 | 13 e 14 | 12–14 | 13, 14 e 19 |
| Revisões | 21 e 23 | 14 | 1 | 18 e 19 |
| Pesquisa dispensada | 17 e 23 | 14 | — | 20 |

## 23. Critério de conclusão do plano

Este plano estará pronto para implementação quando:

- a fundadora aprovar as decisões propostas;
- a estratégia numérica demonstrar os resultados da Fórmulas Spec;
- o gate de implementação da seção 19 estiver aceito.
