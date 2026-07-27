# Product Spec — Vale o Investimento?

## Controle do documento

- **Versão:** 0.2
- **Status:** especificação de produto anterior à implementação
- **Documento de origem:** `docs/product/prd.md`
- **Finalidade:** detalhar comportamentos, regras e critérios do MVP sem definir implementação

## Legenda

- **Decisão aprovada:** comportamento confirmado.
- **Hipótese:** comportamento ou efeito a validar.
- **Item futuro:** fora do MVP.
- **Questão em aberto:** definição necessária antes da especificação final.

## 1. Resultado esperado

A pessoa consegue criar uma simulação para responder:

> Estou pensando em comprar um equipamento para trabalhar. Quantas vendas preciso fazer e em quanto tempo recuperarei o dinheiro?

E, de forma prioritária:

> Com este plano, recuperarei o investimento no prazo que considero aceitável? Se não, quanto precisaria faturar ou cobrar?

O produto apresenta três projeções mensais, por até 60 meses, e permite guardar a simulação no dispositivo.

## 2. Escopo funcional aprovado

### Criar e editar uma simulação

A pessoa poderá:

- nomear a simulação;
- identificar a máquina, equipamento ou ferramenta;
- escolher a data de início efetivo da operação;
- informar os custos iniciais;
- informar os dados da operação mensal;
- informar o prazo máximo desejado para recuperação;

### Resposta principal orientada pelo prazo

O primeiro bloco do resultado deve:

- indicar se o prazo de recuperação considerado aceitável seria atingido;
- mostrar o faturamento mensal mínimo estimado para recuperar nesse prazo, mantendo o preço atual;
- mostrar a quantidade inteira mínima correspondente;
- mostrar o preço mínimo estimado, mantendo a quantidade mensal;
- explicar qual premissa permanece fixa em cada alternativa.

A mensagem pode usar “recupera dentro do prazo considerado aceitável” ou “ultrapassa o prazo considerado aceitável”. Não pode converter essa comparação em ordem de compra, promessa ou garantia.

O resultado mensal deve ser chamado de **resultado operacional mensal estimado**.
Ele não deve ser apresentado como lucro atingido enquanto o investimento inicial
ainda não tiver sido recuperado.

Os cenários pessimista, provável e otimista, o gráfico e a memória de cálculo permanecem disponíveis como detalhamento progressivo.

### Faturamento necessário por prazo

O resultado deve incluir uma tabela que relacione:

- prazo desejado de recuperação;
- faturamento mensal mínimo estimado;
- quantidade inteira de vendas ou serviços necessária por mês.

A visão inicial mostra prazos representativos e oferece acesso aos 60 meses.
O cálculo mantém o preço informado, inclui os custos mensais aplicáveis e
arredonda a quantidade para cima. Se a margem por venda não for positiva, a
tabela informa que não é possível calcular uma quantidade finita com o preço
atual.

### Evolução da recuperação

A expressão “saldo acumulado por cenário” não deve ser usada como título na
interface. A evolução mensal fica em uma área opcional e usa linguagem direta:

- antes da recuperação: “Ainda faltariam R$ X para recuperar”;
- no ponto de equilíbrio: “Investimento recuperado neste ponto”;
- depois da recuperação: “Investimento recuperado; R$ X acumulados após a recuperação”.

A tabela dessa área usa apenas o cenário provável. O gráfico com os três
cenários fica em um segundo nível opcional.
- revisar e alterar valores;
- usar os percentuais padrão dos cenários;
- alterar opcionalmente os percentuais pessimista e otimista.

### Consultar o resultado

Para cada cenário, o produto mostrará:

- quantidade mensal considerada;
- vendas ou serviços necessários;
- meses para recuperação;
- data aproximada;
- evolução do valor ainda não recuperado mês a mês;
- informação de que não houve recuperação, quando aplicável.

### Administrar simulações no dispositivo

A pessoa poderá:

- salvar;
- reabrir;
- renomear;
- duplicar;
- excluir.

## 3. Dados de uma simulação

### 3.1 Identificação

- Nome da simulação, com 1 a 80 caracteres quando informado.
- Descrição ou nome do equipamento.

**Hipótese:** ambos ajudam a reconhecer uma simulação reaberta.

### 3.2 Custos iniciais

Cada categoria aceita valor igual ou maior que zero:

- equipamento;
- frete;
- instalação;
- acessórios;
- treinamento;
- reforma;
- estoque inicial;
- outros custos iniciais.

**Regra aprovada:** o investimento inicial corresponde à soma das categorias informadas e é considerado aplicado no início da projeção.

“Outros custos iniciais” é um único campo monetário. “Descrição dos outros custos” é opcional, aceita até 120 caracteres, não altera o cálculo e aparece na memória quando preenchida.

### 3.3 Operação mensal

- preço médio por venda ou serviço realizado;
- quantidade mensal provável inteira;
- custo por venda ou serviço realizado;
- despesas fixas adicionais;
- impostos sobre a receita, como percentual opcional iniciado em zero;
- taxas sobre vendas ou serviços, como percentual opcional iniciado em zero;
- reserva de manutenção.

Impostos e taxas incidem sobre a receita bruta. Sua soma deve ser menor que 100%. Valores mensais fixos entram em despesas fixas adicionais. A quantidade de cenário pode ser uma média decimal, sem arredondamento intermediário.

A reserva de manutenção é um valor exclusivamente mensal, iniciado em zero, aplicado igualmente aos três cenários e independente da quantidade. Representa provisão média para manutenção preventiva, corretiva, pequenas peças e desgaste.

## 4. Cenários

### Cenário pessimista

- Padrão: quantidade provável reduzida em 20%.
- Percentual pode ser alterado.

### Cenário provável

- Usa a quantidade mensal informada.
- Não recebe ajuste.

### Cenário otimista

- Padrão: quantidade provável aumentada em 20%.
- Percentual pode ser alterado.

### Regras aprovadas

- Alterar percentuais é opcional.
- Os padrões devem estar disponíveis sem configuração.
- O ajuste incide sobre a quantidade de vendas ou serviços realizados.
- Os demais valores permanecem iguais entre cenários, salvo alteração da própria simulação.
- O resultado deve identificar claramente o cenário.

**Hipótese:** manter os demais valores constantes torna a diferença entre cenários compreensível.

## 5. Modelo conceitual da projeção

Esta seção registra o raciocínio de produto a ser revisado por contador ou profissional financeiro. Não substitui a fórmula final aprovada.

### Conceitos

- **Investimento inicial:** soma dos custos iniciais.
- **Valor por venda ou serviço antes das despesas mensais:** preço médio menos custo por venda ou serviço.
- **Resultado mensal estimado:** valor gerado pela quantidade do cenário, descontadas as despesas mensais aplicáveis.
- **Saldo acumulado:** começa com o investimento inicial negativo e recebe o resultado estimado de cada mês.
- **Recuperação:** primeiro ponto em que o saldo acumulado deixa de ser negativo.

A memória de cálculo deve preservar os valores intermediários sem arredondamento e apresentar a data de início utilizada, os meses exatos, a equivalência aproximada em dias e a premissa de distribuição regular das vendas, receitas e custos.

### Regras aprovadas

- O investimento ocorre no início.
- A projeção avança em períodos mensais.
- O horizonte termina no mês 60.
- Se o saldo não atingir a recuperação até o mês 60, o produto deve informar que, com os valores fornecidos, o investimento não se recupera dentro do período projetado.
- O produto não extrapola o prazo como promessa.

### Definições aprovadas

- Impostos e taxas percentuais são descontados do preço médio.
- A margem por venda desconta impostos, taxas e custo variável.
- O resultado mensal desconta despesas fixas adicionais e reserva de manutenção.
- Vendas necessárias usam o resultado líquido médio por venda e são arredondadas para cima.
- O prazo pode conter fração de mês e é exibido com uma casa decimal.
- A equivalência aproximada usa 30,44 dias por mês.
- A data é calculada desde o início efetivo da operação e exibida em mês e ano.

### Precisão e data

- Valores monetários: `0,00` a `999.999.999,99`, até duas casas.
- Quantidade: inteiro entre 1 e 1.000.000.
- Impostos e taxas: 0% a 99,99% individualmente, até duas casas e soma menor que 100%.
- Variações: −90% a +500%, até duas casas.
- Meses exibidos com uma casa; percentuais com até duas; moeda com duas.
- Resultados intermediários não são arredondados nem substituídos por valores formatados.
- A implementação deve evitar erros perceptíveis de ponto flutuante; a representação técnica será decidida no plano técnico.
- Dias são arredondados ao inteiro mais próximo e somados como dias corridos.
- Empates exatos terminados em `0,5` são arredondados para o inteiro seguinte.
- Data de início obrigatória, sugerida como atual e limitada a hoje ou futuro.
- Mensagem: “A data de início deve ser hoje ou uma data futura.”

## 6. Regras de resultado

### Estado com recuperação

O resultado deve:

- identificar o cenário;
- mostrar vendas ou serviços necessários;
- mostrar o prazo aproximado em meses;
- mostrar a data aproximada;
- mostrar o saldo acumulado mensal;
- repetir as principais premissas;
- manter o aviso obrigatório visível.

Exemplo de linguagem permitida:

> Com os valores informados, o investimento recuperaria o valor aplicado em aproximadamente 14 meses.

### Estado sem recuperação em 60 meses

O resultado deve:

- afirmar que a recuperação não ocorre dentro dos 60 meses projetados;
- evitar prazo inventado ou extrapolado;
- mostrar o saldo acumulado até o mês 60;
- permitir alteração das premissas;
- evitar “não compre” ou julgamento equivalente.

Exemplo candidato:

> Com os valores informados, o investimento não recuperaria o valor aplicado dentro dos 60 meses projetados.

### Estado sem resultado mensal positivo

**Regra candidata:** quando receitas menos custos e despesas não gerarem resultado mensal positivo, explicar que a operação informada não reduz o valor ainda a recuperar.

O texto e o tratamento definitivo dependem da revisão das fórmulas.

### Saldo acumulado

- Apresentar do mês zero ao 60.
- Usar gráfico de linha com referência em zero e ponto aproximado de recuperação.
- Fornecer resumo textual e tabela acessível com mês e saldo.
- Não diferenciar valores positivos e negativos apenas por cor.
- Se não houver recuperação, manter o gráfico até o mês 60.
- Se o gráfico falhar, resultado e tabela permanecem disponíveis.
- A tabela pode iniciar resumida se houver ação acessível para consultar todos os meses.

## 7. Jornada e estados

### Etapa 1 — Introdução

A pessoa deve entender:

- o que a simulação responde;
- que o pagamento é considerado no início;
- que financiamento não está incluído;
- que o horizonte é de 60 meses;
- que o resultado é uma estimativa.

### Etapa 2 — Identificação

A pessoa nomeia a simulação, identifica o item avaliado e confirma a data obrigatória de início efetivo da operação, inicialmente preenchida com a data atual.

### Etapa 3 — Custos iniciais

A pessoa informa as categorias aplicáveis e vê o total inicial.

### Etapa 4 — Operação mensal

A pessoa informa preço, quantidade, custo, despesas, impostos/taxas e manutenção.

### Etapa 5 — Revisão

A pessoa confere:

- total inicial;
- valores mensais;
- quantidade provável;
- percentuais dos cenários.

### Etapa 6 — Resultado

A pessoa compara pessimista, provável e otimista e consulta a evolução mensal.

### Etapa 7 — Continuidade

A pessoa altera valores ou salva a simulação. Uma simulação salva pode ser reaberta, renomeada, duplicada ou excluída.

## 8. Validação dos dados

### Regras aprovadas

- Valores monetários ficam entre `0,00` e `999.999.999,99`, com até duas casas.
- Investimento inicial total e preço médio devem ser maiores que zero.
- Quantidade mensal provável deve ser inteira entre 1 e 1.000.000.
- Impostos e taxas individuais ficam entre 0% e 99,99%, com até duas casas.
- A soma de impostos e taxas deve ser menor que 100%.
- Variações ficam entre −90% e +500%, com até duas casas.
- A data de início deve ser atual ou futura.
- O produto deve explicar erros em linguagem acionável.
- A pessoa deve poder corrigir dados sem perder a simulação em andamento.
- O resultado não deve ser apresentado quando faltarem dados indispensáveis.

Não restam questões de validação das fórmulas.

## 9. Gestão das simulações

### Salvar

- Salva no dispositivo a identificação, entradas, percentuais e informações necessárias para recompor os resultados.
- Não exige conta.

### Reabrir

- Restaura a simulação salva e permite edição.

### Renomear

- Altera apenas a identificação da simulação.

### Duplicar

- Cria uma nova simulação com os mesmos dados.
- Cria um novo identificador local.
- Acrescenta “ (cópia)” ao nome, reduzindo apenas a parte original se necessário para respeitar 80 caracteres.

### Excluir

- Remove a simulação daquele dispositivo.
- Deve exigir uma confirmação compreensível.
- Deve informar o efeito da exclusão.
- Não existe lixeira, exclusão em massa ou recuperação.

### Dados e ordenação

Cada simulação contém identificador local, nome, datas de criação e alteração, entradas, configurações dos cenários e versão do formato. A ordenação padrão usa alteração mais recente primeiro. Cada item mostra nome, última alteração, investimento inicial e prazo principal ou indicação de não recuperação.

### Rascunho

- No máximo um rascunho automático local da simulação atual.
- Atualizado após alterações válidas.
- Oferece retomada após recarregar.
- Removido após salvamento concluído ou descarte confirmado.
- Sua falha não impede o cálculo.
- A impossibilidade de preservá-lo deve ser informada.

### Limite e nomes

- No máximo 50 simulações salvas por dispositivo; o rascunho não conta.
- No limite, atualizar uma existente continua permitido.
- Criar ou duplicar fica indisponível até a exclusão de uma simulação.
- Salvar sem nome usa “Simulação sem nome”.

### Aviso de perda local

> As simulações ficam somente neste dispositivo e podem ser perdidas se os dados do navegador forem apagados. Não há recuperação, nuvem ou cópia de segurança no MVP.

### Estado sem simulações

Deve explicar que ainda não há simulações salvas e oferecer o início de uma nova simulação.

### Limitação de continuidade

Deve ficar claro que:

- simulações não são sincronizadas;
- outro dispositivo não terá acesso;
- a limpeza dos dados do dispositivo pode remover as simulações.

## 10. Comunicação e conteúdo

### Expressão principal

**Decisão aprovada:** “venda ou serviço realizado”.

### Linguagem permitida

- “Com os valores informados...”
- “A projeção indica...”
- “aproximadamente...”
- “neste cenário...”
- “dentro dos 60 meses projetados...”

### Linguagem proibida

- “compre”;
- “não compre”;
- “investimento seguro”;
- “retorno garantido”;
- “lucro garantido”;
- qualquer formulação equivalente a recomendação ou garantia.

### Aviso obrigatório

> Os resultados são projeções baseadas nos valores fornecidos. Custos e variações não previstos podem alterar o resultado. Esta simulação não substitui orientação contábil, financeira ou jurídica.

O conteúdo pode ser ajustado após revisão jurídica sem perder esses significados.

## 11. Privacidade

### Decisões aprovadas

- As simulações permanecem no dispositivo.
- Os dados financeiros do formulário não são transmitidos.
- Os cálculos não dependem de serviços externos.
- O MVP não usa analytics com cookies.
- O MVP não exige conta.

### Comunicação necessária

A pessoa deve entender onde os dados ficam e as limitações da persistência local.

### Item futuro

Qualquer analytics ou cookie exige revisão de privacidade anterior à inclusão.

## 12. Fora do MVP

- financiamento, juros e parcelas;
- conta e nuvem;
- compartilhamento;
- PDF;
- e-mail;
- analytics com cookies;
- monetização;
- serviços externos de cálculo;
- investimentos financeiros;
- franquias complexas;
- compra completa de empresas.

## 13. Critérios de aceitação de produto

### Simulação

- Todas as categorias iniciais aprovadas podem ser representadas.
- Todos os dados mensais aprovados podem ser representados.
- O total inicial reflete as categorias informadas.
- Os três cenários usam os percentuais definidos.
- Alterar percentuais é opcional.
- A projeção não ultrapassa 60 meses.

### Resultado

- Cada cenário mostra os quatro resultados exigidos.
- A ausência de recuperação em 60 meses é comunicada.
- Premissas e aviso estão disponíveis.
- Nenhum resultado contém recomendação ou garantia.

### Persistência

- Uma simulação pode ser salva, reaberta, renomeada, duplicada e excluída no dispositivo.
- Nenhuma dessas ações exige conta.
- Não é oferecido compartilhamento, PDF ou e-mail.
- O rascunho obedece ao limite de um e não impede cálculos quando falha.

### Privacidade

- Dados financeiros não deixam o dispositivo.
- Nenhum serviço externo participa do cálculo.
- Não há analytics com cookies.

Os critérios relativos às fórmulas só poderão ser finalizados depois das decisões abertas e da revisão profissional.

## 14. Qualidade e decisão sobre validação com usuários

### Plano original — dispensado

1. Entrevistar de 8 a 10 potenciais usuários.
2. Testar o protótipo com pelo menos 5 pessoas.
3. Observar a jornada sem oferecer ajuda.
4. Verificar se pelo menos 4 de 5 concluem.
5. Pedir que expliquem o resultado com suas próprias palavras.
6. Verificar se pelo menos 4 de 5 compreendem.
7. Confirmar que nenhuma pessoa interpreta o resultado como garantia.

### Composição da pesquisa

- Entrevistas com 8 a 10 pessoas que tenham considerado equipamento produtivo nos últimos 24 meses.
- Pelo menos 3 de produção, fabricação ou impressão 3D.
- Pelo menos 3 de serviços, academia, estética ou atendimento.
- Pelo menos 2 de alimentação, comércio ou outro segmento.
- Buscar diversidade de experiência, finanças, idade, uso de celular/computador e estágio do negócio.
- Teste com 5 participantes, no máximo 2 do mesmo segmento e pelo menos 1 com baixa familiaridade financeira.
- Fluxo sem instrução e três perguntas formais de compreensão.

### Definição formal de compreensão

A pessoa deve conseguir explicar:

- que os valores dependem das informações fornecidas;
- o que significa o prazo;
- o que significam os cenários;
- que o resultado não garante retorno.

Perguntas formais:

1. “Com suas palavras, o que significa o prazo mostrado?”
2. “Quais informações podem fazer esse resultado mudar?”
3. “Esse resultado garante retorno ou recomenda comprar? Por quê?”

A compreensão exige uma resposta correta sobre prazo, dependência das entradas e ausência de garantia ou recomendação.

### Decisão vigente

A fundadora dispensou entrevistas, protótipo navegável e testes com participantes. Os critérios 4 de 5 não bloqueiam a implementação.

Risco aceito:

- hipóteses de compreensão e utilidade seguirão sem validação direta com o público;
- problemas que seriam descobertos em pesquisa podem chegar à implementação;
- testes automatizados verificam comportamento especificado, mas não substituem evidência de usabilidade ou compreensão.

Controles mantidos:

- revisão interna dos fluxos e textos;
- testes automatizados das fórmulas, validações, persistência e jornadas críticas;
- verificações automatizadas e manuais de acessibilidade;
- revisões profissionais anteriores ao lançamento.

### Antes do lançamento público

- revisão das fórmulas por contador ou profissional financeiro;
- revisão dos termos e avisos por profissional jurídico;
- revisão de privacidade antes de analytics ou cookies.
- revisão de acessibilidade por avaliador independente.

Responsáveis por função:

- produto e recrutamento: fundadora;
- fórmulas: contador ou profissional financeiro externo;
- termos: advogado externo;
- privacidade: profissional jurídico ou de proteção de dados;
- acessibilidade: avaliador independente;
- qualidade técnica: responsável pelo desenvolvimento.

Antes do lançamento, cada revisão ocorrida será registrada em `docs/reviews/` com nome, data, escopo, observações e situação. Os arquivos de revisão não existem ainda e nenhuma revisão é declarada como realizada.

Quando as revisões ocorrerem, os registros serão `financial-review.md`, `legal-review.md`, `privacy-review.md` e `accessibility-review.md`.

## 15. Hipóteses

- As entradas são conhecidas ou estimáveis.
- Três cenários ajudam a compreender incerteza.
- ±20% é um padrão útil.
- O saldo mensal torna a projeção mais transparente.
- Persistência no dispositivo é suficiente.
- Linguagem condicional evita interpretação como garantia.
- O simulador básico gratuito atrairá usuários por conteúdo e buscas.
- Recursos profissionais poderão ser pagos no futuro.

## 16. Itens futuros

- financiamento;
- recursos profissionais pagos;
- conta, nuvem e sincronização;
- compartilhamento, PDF e e-mail;
- comparação entre alternativas;
- acompanhamento do realizado;
- analytics após revisão de privacidade;
- projeções mais avançadas.

## 17. Questões ainda abertas

Não restam ambiguidades funcionais conhecidas no escopo atual.

Os nomes dos profissionais externos são pendências operacionais permitidas durante o protótipo.

## 18. Rastreabilidade com o PRD

| Tema | PRD | Product Spec | Fórmulas Spec |
|---|---|---|---|
| Público e problema | Seções 3–7 | Seção 1 | — |
| Entradas | Seções 13 e 16 | Seções 2–3 e 8 | Seções 2 e 5 |
| Cenários | Seção 13.5 | Seção 4 | Seção 7 |
| Projeção e resultados | Seções 13.6 e 16 | Seções 5–6 | Seções 3–10 |
| Jornada | Seção 15 | Seção 7 | — |
| Persistência | Seções 13.7 e 16 | Seção 9 | — |
| Comunicação e aviso | Seções 16 e 25 | Seção 10 | Seções 9–11 |
| Privacidade | Seções 13.8 e 20 | Seção 11 | — |
| Validação | Seções 17 e 23 | Seção 14 | Seções 13–14 |
| Hipóteses | Seção 18 | Seção 15 | Seção 16 |
| Itens futuros | Seção 14 | Seção 16 | Seção 16 |
| Questões abertas | Seção 22 | Seção 17 | Seção 16 |
| Pesquisa | Seções 17, 21 e 23 | Seção 14 | — |
| Responsáveis | Seção 21 | Seção 14 | Controle do documento |
| Território e acessibilidade | Seções 20–21 | Seção 20 | — |

## 19. Revisão cruzada

### Consistências confirmadas

- O público e a pergunta prioritária são os mesmos nos dois documentos.
- As oito categorias de custos iniciais estão representadas nos dois documentos.
- Os sete dados de operação mensal, contando impostos e taxas separadamente, estão representados nos dois documentos.
- Os cenários usam os mesmos padrões de −20%, provável e +20%, com ajuste opcional.
- Os dois documentos limitam a projeção a 60 meses e exigem vendas necessárias, prazo, data aproximada e saldo acumulado mensal.
- Os dois documentos exigem comunicação específica quando não houver recuperação no horizonte.
- Persistência local inclui as mesmas cinco ações: salvar, renomear, duplicar, excluir e reabrir.
- Conta, nuvem, compartilhamento, PDF, e-mail, financiamento e monetização permanecem fora do MVP.
- As regras de comunicação, o aviso obrigatório e as expressões proibidas são equivalentes.
- As restrições de privacidade e o plano mínimo de validação são equivalentes.
- As revisões financeira, jurídica, de privacidade e acessibilidade aparecem nas mesmas condições.

### Pendências que não são ambiguidades

- Implementar e verificar o produto.
- Identificar os revisores externos.
- Realizar e registrar as revisões profissionais.

As fórmulas continuam pendentes de revisão por contador ou profissional financeiro antes do lançamento público.

## 20. Território, localização e acessibilidade

### Território e localização

- Lançamento inicial: Brasil.
- Idioma: português brasileiro.
- Moeda: real brasileiro.
- Entrada de datas no padrão brasileiro.
- Resultado da data de recuperação em mês e ano.
- Outros idiomas, moedas e territórios ficam fora do MVP.

### Acessibilidade

O alvo é conformidade WCAG 2.2 nível AA em todas as páginas e variações responsivas do MVP.

Requisitos mínimos:

- toda ação utilizável por teclado;
- ordem de foco coerente e foco visível;
- campos com rótulos, instruções e erros associados de forma acessível;
- conteúdo e estados interpretáveis por leitores de tela;
- contraste conforme o nível AA;
- texto redimensionável a 200% sem perda de conteúdo ou funcionalidade;
- refluxo do conteúdo sem rolagem bidimensional nas condições previstas pela WCAG 2.2;
- alvos de interação compatíveis com os critérios aplicáveis do nível AA;
- nenhuma informação transmitida somente por cor, posição ou elemento visual;
- gráfico acompanhado por resumo textual e tabela acessível;
- mensagens de erro que indiquem o problema e como corrigi-lo;
- movimento não essencial reduzido ou evitável quando aplicável.

A avaliação independente ocorre antes do lançamento. O produto não declarará conformidade antes dessa avaliação e do tratamento de eventuais ressalvas.
