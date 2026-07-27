# PRD — Vale o Investimento?

## Controle do documento

- **Versão:** 0.3
- **Status:** aprovado para planejamento técnico e implementação
- **Base:** descoberta inicial e decisões de produto aprovadas
- **Documento complementar:** `docs/product/product-spec.md`

## Legenda

- **Decisão aprovada:** integra o direcionamento ou o escopo do produto.
- **Hipótese:** precisa ser validada por evidência.
- **Item futuro:** está fora do MVP e não representa compromisso de entrega.
- **Questão em aberto:** ainda exige definição.

Este PRD descreve o produto e seus resultados esperados. Não define arquitetura, bibliotecas ou componentes técnicos.

## 1. Resumo executivo

**Vale o Investimento?** será uma aplicação web para microempreendedores, profissionais autônomos e pequenos prestadores de serviço que avaliam comprar uma máquina, equipamento ou ferramenta profissional para gerar renda.

O produto responderá, em linguagem acessível:

> Estou pensando em comprar um equipamento para trabalhar. Quantas vendas preciso fazer e em quanto tempo recuperarei o dinheiro?

O produto também responderá, a partir de metas definidas pela própria pessoa:

> Quanto preciso faturar por mês e quanto preciso cobrar por venda ou serviço para recuperar o investimento no prazo que considero aceitável?

A pessoa informará os custos iniciais, as condições mensais da operação e a quantidade provável de vendas ou serviços realizados. O produto apresentará cenários pessimista, provável e otimista, projetados mensalmente por até 60 meses.

O resultado principal mostrará se o prazo de recuperação considerado aceitável seria atingido, além do faturamento mensal, quantidade e preço mínimo estimados para recuperar o investimento nesse prazo. O resultado operacional mensal, os cenários, a data e a evolução do valor ainda não recuperado permanecem como detalhamento. Todas as respostas serão estimativas condicionadas aos valores fornecidos, nunca recomendações ou garantias.

As simulações poderão ser salvas e administradas no próprio dispositivo. O MVP não terá conta, nuvem, compartilhamento, PDF, e-mail, financiamento, monetização ou transmissão dos dados financeiros do formulário.

## 2. Visão do produto

**Decisão aprovada:** tornar mais compreensível a avaliação de uma compra usada para trabalhar e gerar renda, permitindo que pessoas sem formação financeira organizem suas premissas e entendam o possível tempo de recuperação do dinheiro aplicado.

O produto deverá:

- usar linguagem cotidiana;
- explicar o resultado, não apenas apresentar números;
- tornar as premissas visíveis;
- mostrar como variações nas vendas alteram a projeção;
- comunicar incerteza sem impedir a compreensão;
- apoiar reflexão, sem emitir uma ordem de compra.

## 3. Problema

Ao avaliar a compra de um equipamento profissional, pequenas operações precisam comparar o dinheiro aplicado no início com o valor que poderá ser gerado pelas vendas ou serviços ao longo do tempo.

Essa decisão é difícil porque:

- custos iniciais podem estar dispersos;
- faturamento pode ser confundido com dinheiro disponível;
- custos por venda e despesas adicionais podem ser esquecidos;
- o volume futuro é incerto;
- cálculos financeiros podem ser pouco acessíveis;
- uma projeção sem contexto pode transmitir falsa precisão.

**Hipótese:** organizar as premissas e mostrar três cenários ajudará mais do que apresentar apenas uma conta isolada.

## 4. Contexto

Uma compra profissional pode envolver mais que o preço do equipamento: frete, instalação, acessórios, treinamento, reforma e estoque inicial também podem ser necessários. Depois da compra, cada venda ou serviço pode gerar custos, impostos, taxas, manutenção e novas despesas fixas.

O MVP trata o investimento como pago no início. Financiamento, juros e parcelas não fazem parte da análise.

O horizonte máximo de 60 meses limita a promessa do produto: quando o valor não for recuperado nesse período, o produto informará isso claramente, sem extrapolar ou concluir que a compra é boa ou ruim.

## 5. Público principal

**Decisão aprovada:** o público inicial é formado por:

- microempreendedores;
- profissionais autônomos;
- pequenos prestadores de serviço;
- pessoas desses grupos que avaliam comprar uma máquina, equipamento ou ferramenta profissional para gerar renda.

Não é obrigatório que o público conheça payback, VPL, TIR ou outros termos financeiros.

## 6. Personas ou perfis de uso

Os perfis são **hipóteses de pesquisa**, não personas validadas.

### Perfil A — Microempreendedora que quer produzir mais

Já vende produtos e avalia uma máquina para aumentar sua capacidade. Conhece o preço cobrado, mas pode não reunir todos os custos em uma única análise.

### Perfil B — Profissional autônomo que quer oferecer um serviço

Avalia um equipamento ou ferramenta para realizar atendimentos ou serviços pagos. Precisa entender quantos serviços seriam necessários para recuperar o valor aplicado.

### Perfil C — Pequeno prestador que estrutura a operação

Precisa combinar equipamento, acessórios, treinamento, pequena reforma e estoque inicial para iniciar ou ampliar uma atividade geradora de renda.

## 7. Situações de uso

O produto será usado:

- antes de realizar uma compra profissional;
- ao organizar custos que acompanham o item principal;
- ao estimar vendas ou serviços mensais;
- ao comparar uma expectativa provável com variações de 20% para menos e para mais;
- ao rever premissas depois de obter novas informações;
- ao reabrir ou duplicar uma simulação para explorar outra possibilidade.

O produto não será usado no MVP para avaliar financiamento, investimento financeiro ou aquisição complexa de empresas.

## 8. Alternativas atuais

- cálculo mental;
- papel, caderno ou notas;
- calculadora;
- planilhas próprias ou prontas;
- conversa com contador, consultor ou pessoa de confiança;
- simuladores de fornecedores ou instituições financeiras;
- decisão por intuição;
- adiamento da decisão.

**Hipótese:** o produto será percebido como mais claro que uma calculadora e mais simples que uma planilha financeira.

## 9. Proposta de valor

Para quem pensa em comprar um equipamento para trabalhar, **Vale o Investimento?** transforma custos e expectativas mensais em uma projeção compreensível de quantas vendas ou serviços seriam necessários e quando o dinheiro aplicado poderia ser recuperado, apresentando cenários e limitações sem prometer retorno.

## 10. Objetivos do produto

- Organizar os custos iniciais e mensais da decisão.
- Ajudar a distinguir receita de saldo disponível para recuperar o investimento.
- Mostrar o efeito do volume de vendas sobre o prazo.
- Explicar a projeção sem exigir conhecimento financeiro.
- Ajudar a pessoa a identificar premissas que precisam ser revistas.
- Preservar confiança por meio de comunicação condicional e privacidade.

## 11. Objetivos do MVP

**Decisão aprovada:** reduzir o esforço de interpretação e responder primeiro:

- se recuperaria o investimento dentro do prazo desejado;
- quanto seria necessário faturar por mês mantendo o preço informado;
- quantas vendas ou serviços seriam necessários por mês;
- qual preço mínimo estimado permitiria recuperar o investimento no prazo mantendo a quantidade mensal informada.
- quanto seria necessário faturar e quantas realizações mensais seriam necessárias para recuperar o investimento em cada prazo de 1 a 60 meses.

- Validar se o público consegue informar os dados solicitados.
- Validar se a jornada pode ser concluída sem ajuda.
- Validar se vendas necessárias, prazo e valor ainda não recuperado são compreendidos.
- Validar se os três cenários ajudam sem aumentar excessivamente a complexidade.
- Confirmar que o resultado não é interpretado como garantia.
- Permitir que uma simulação seja retomada no mesmo dispositivo.

## 12. Não objetivos

O MVP não pretende:

- recomendar comprar ou não comprar;
- garantir retorno ou lucro;
- avaliar ações, fundos, criptomoedas, previdência ou imóveis para valorização;
- avaliar empréstimos ou financiamentos;
- avaliar franquias complexas ou compra completa de empresas;
- substituir orientação contábil, financeira ou jurídica;
- oferecer conta, nuvem ou colaboração;
- compartilhar por link, PDF ou e-mail;
- monetizar a experiência;
- integrar dados bancários, fiscais ou comerciais;
- acompanhar o resultado real depois da compra.

## 13. Escopo do MVP

### 13.0 Critério pessoal da simulação

**Decisão aprovada:** incluir como entradas obrigatórias:

- prazo máximo desejado para recuperação, em número inteiro de 1 a 60 meses.

O produto compara o cenário provável com o prazo informado. “Recupera dentro do prazo” descreve apenas a relação matemática entre os valores informados; não constitui recomendação de compra.

### 13.1 Investimentos incluídos — decisão aprovada

- máquinas;
- equipamentos;
- ferramentas profissionais;
- acessórios;
- instalação;
- treinamento;
- pequena reforma associada;
- estoque inicial.

### 13.2 Investimentos excluídos — decisão aprovada

- ações;
- fundos;
- criptomoedas;
- previdência;
- imóveis para valorização;
- empréstimos;
- financiamentos;
- franquias complexas;
- compra completa de empresas.

### 13.3 Custos iniciais — decisão aprovada

- equipamento;
- frete;
- instalação;
- acessórios;
- treinamento;
- reforma;
- estoque inicial;
- outros custos iniciais.

“Outros custos iniciais” é um único campo monetário, acompanhado de “Descrição dos outros custos”, texto opcional de até 120 caracteres que não altera o cálculo. Não haverá lista dinâmica no MVP.

### 13.4 Operação mensal — decisão aprovada

- preço médio por venda ou serviço;
- quantidade mensal inteira;
- custo por venda ou serviço;
- despesas fixas adicionais;
- impostos sobre a receita, em percentual opcional iniciado em zero;
- taxas sobre vendas ou serviços, em percentual opcional iniciado em zero;
- reserva de manutenção.

A soma de impostos e taxas deve ser menor que 100%. Valores fixos, como mensalidade, licença, contador ou tarifa fixa, entram em despesas fixas adicionais.

A reserva de manutenção é exclusivamente mensal, inicia em zero, não é percentual e é aplicada igualmente aos três cenários, sem variar com a quantidade.

### 13.5 Cenários — decisão aprovada

- **Pessimista:** 20% menos vendas que a quantidade informada.
- **Provável:** quantidade informada.
- **Otimista:** 20% mais vendas que a quantidade informada.
- Os percentuais poderão ser alterados, mas essa configuração não será obrigatória.

### 13.6 Tempo e resultados — decisão aprovada

- Valores e projeções mensais.
- Horizonte máximo de 60 meses.
- Vendas ou serviços necessários.
- Meses exatos até a recuperação, exibidos com uma casa decimal no resumo.
- Data aproximada da recuperação.
- Saldo acumulado mensal.
- Comunicação clara quando não houver recuperação em 60 meses.

A data parte do início efetivo da operação, escolhido pelo usuário. Esse campo é obrigatório e pode iniciar preenchido com a data atual. A exibição principal usa mês e ano. A equivalência em dias usa 30,44 dias por mês e é explicitamente aproximada.

A data deve ser atual ou futura. Os dias aproximados são arredondados ao inteiro mais próximo e somados como dias corridos, sem considerar dias úteis ou feriados.

### 13.7 Persistência — decisão aprovada

No próprio dispositivo, será possível:

- salvar;
- renomear;
- duplicar;
- excluir;
- reabrir uma simulação.

Não haverá conta, nuvem, compartilhamento, PDF ou e-mail.

Cada simulação terá identificador local, nome, datas de criação e alteração, entradas, configurações dos cenários e versão do formato dos dados. A lista será ordenada pela alteração mais recente e mostrará nome, data, investimento inicial e prazo principal ou ausência de recuperação.

Haverá no máximo um rascunho automático local da simulação atual. Ele será atualizado após alterações válidas, poderá ser retomado após recarregar a página e será removido após salvamento ou descarte confirmado. Falha no rascunho não impedirá o cálculo e deverá ser informada.

O dispositivo poderá manter até 50 simulações salvas; o rascunho não entra nesse limite. Ao atingir 50, será possível atualizar uma simulação existente, mas criar ou duplicar exigirá excluir uma anterior.

Ao salvar sem nome, o produto usará “Simulação sem nome”. Ao duplicar, acrescentará “ (cópia)”, reduzindo apenas a parte do nome original se necessário para respeitar 80 caracteres.

Aviso sobre perda local:

> As simulações ficam somente neste dispositivo e podem ser perdidas se os dados do navegador forem apagados. Não há recuperação, nuvem ou cópia de segurança no MVP.

### 13.8 Privacidade — decisão aprovada

- As simulações permanecem no dispositivo.
- Não haverá analytics com cookies no MVP.
- Os dados financeiros do formulário não serão transmitidos.
- Serviços externos não serão usados para realizar os cálculos.

### 13.9 Limites e precisão — decisão aprovada

- Valores monetários entre `R$ 0,00` e `R$ 999.999.999,99`, com até duas casas decimais.
- Investimento inicial total e preço médio maiores que zero.
- Quantidade mensal inteira entre 1 e 1.000.000.
- Impostos e taxas individuais entre 0% e 99,99%, com até duas casas e soma menor que 100%.
- Variações de cenário entre −90% e +500%, com até duas casas.
- Nome informado entre 1 e 80 caracteres.
- Descrição dos outros custos com até 120 caracteres.
- Valores monetários exibidos com duas casas, meses com uma e percentuais com até duas.
- Resultados intermediários não são arredondados nem substituídos por valores formatados.
- A implementação deverá evitar erros perceptíveis de ponto flutuante; a representação técnica será definida posteriormente.

## 14. Itens futuros

- financiamento, juros e parcelas;
- recursos profissionais pagos;
- comparação entre equipamentos;
- compartilhamento;
- conta e sincronização em nuvem;
- PDF e envio por e-mail;
- acompanhamento entre projeção e resultado real;
- tratamentos avançados de sazonalidade;
- análises para redução de custos ou substituição de ativos;
- revisão de analytics ou cookies, somente após revisão de privacidade.

Nenhum item futuro representa compromisso de entrega.

## 15. Jornada principal

A jornada deve priorizar a resposta simples. Cenários, gráfico e memória de cálculo ficam disponíveis como aprofundamento e não competem com o resultado principal.

1. A pessoa entende o propósito, o limite de 60 meses e o caráter estimativo.
2. Nomeia a simulação e identifica o equipamento ou ferramenta.
3. Informa os custos iniciais aplicáveis.
4. Informa preço, quantidade provável, custo por venda ou serviço, despesas fixas, impostos e taxas e reserva de manutenção.
5. Revisa os valores.
6. Vê os cenários pessimista, provável e otimista.
7. Compreende vendas necessárias, meses, data aproximada e quanto ainda falta recuperar.
8. Altera valores ou, opcionalmente, percentuais dos cenários.
9. Salva a simulação no dispositivo.
10. Depois, pode reabrir, renomear, duplicar ou excluir a simulação.

## 16. Requisitos de alto nível

- **RAP-00 — Decisão aprovada:** apresentar uma conclusão condicional sobre o atendimento do prazo de recuperação considerado aceitável.
- **RAP-00A — Decisão aprovada:** apresentar faturamento mensal e quantidade mensal necessários para recuperar o investimento no prazo, mantendo o preço informado.
- **RAP-00B — Decisão aprovada:** apresentar preço mínimo estimado para recuperar o investimento no prazo, mantendo a quantidade informada.
- **RAP-00C — Decisão aprovada:** arredondar a quantidade necessária para cima até uma realização inteira e o preço mínimo para cima até o próximo centavo.
- **RAP-00D — Decisão aprovada:** apresentar uma tabela de faturamento e quantidade mensal necessários para recuperar o investimento em prazos de 1 a 60 meses, mantendo o preço informado.

### Dados

- **RAP-01 — Decisão aprovada:** aceitar as categorias de custos iniciais definidas no escopo.
- **RAP-02 — Decisão aprovada:** aceitar os dados mensais definidos no escopo.
- **RAP-03 — Decisão aprovada:** usar “venda ou serviço realizado” como expressão principal.
- **RAP-04 — Decisão aprovada:** permitir revisão e correção antes e depois do resultado.
- **RAP-04A — Decisão aprovada:** exigir quantidade provável inteira e permitir médias decimais calculadas nos cenários.
- **RAP-04B — Decisão aprovada:** exigir data de início da operação, inicialmente preenchida com a data atual.
- **RAP-04C — Decisão aprovada:** aceitar somente data atual ou futura e usar a mensagem aprovada para datas anteriores.
- **RAP-04D — Decisão aprovada:** aplicar os limites e precisões definidos na Fórmulas Spec.

### Cenários e projeção

- **RAP-05 — Decisão aprovada:** apresentar cenários pessimista, provável e otimista.
- **RAP-06 — Decisão aprovada:** usar −20%, 0% e +20% sobre a quantidade provável como padrões.
- **RAP-07 — Decisão aprovada:** permitir alteração opcional dos percentuais pessimista e otimista.
- **RAP-08 — Decisão aprovada:** projetar mensalmente por até 60 meses.
- **RAP-09 — Decisão aprovada:** mostrar vendas necessárias, meses, data aproximada e evolução mensal do valor ainda não recuperado.
- **RAP-10 — Decisão aprovada:** informar claramente quando não houver recuperação em 60 meses.
- **RAP-10A — Decisão aprovada:** arredondar somente o resultado final de vendas necessárias para cima.
- **RAP-10B — Decisão aprovada:** exibir meses com uma casa decimal e data principal em mês e ano.
- **RAP-10C — Decisão aprovada:** disponibilizar memória de cálculo com entradas, valores intermediários, meses exatos, dias aproximados, data inicial e premissa de distribuição regular.
- **RAP-10D — Decisão aprovada:** apresentar a evolução do mês zero ao 60 em linguagem direta; a tabela principal usa o cenário provável e o gráfico comparativo fica em um segundo nível opcional.

### Comunicação

- **RAP-11 — Decisão aprovada:** apresentar estimativas condicionais, não recomendações.
- **RAP-12 — Decisão aprovada:** permitir formulações como: “Com os valores informados, o investimento recuperaria o valor aplicado em aproximadamente 14 meses.”
- **RAP-13 — Decisão aprovada:** não usar “compre”, “não compre”, “investimento seguro”, “retorno garantido” ou “lucro garantido”.
- **RAP-14 — Decisão aprovada:** exibir o aviso aprovado sobre projeções e orientação profissional.
- **RAP-15 — Decisão aprovada:** explicar resultados sem depender de jargão financeiro.

### Simulações

- **RAP-16 — Decisão aprovada:** salvar simulações no dispositivo.
- **RAP-17 — Decisão aprovada:** permitir renomear, duplicar, excluir e reabrir.
- **RAP-18 — Decisão aprovada:** deixar claro que excluir remove a simulação daquele dispositivo.
- **RAP-18A — Decisão aprovada:** exigir confirmação de exclusão, sem lixeira, exclusão em massa ou recuperação.
- **RAP-18B — Decisão aprovada:** manter no máximo um rascunho automático local conforme as regras do escopo.
- **RAP-18C — Decisão aprovada:** limitar o dispositivo a 50 simulações salvas, sem contar o rascunho.

### Privacidade

- **RAP-19 — Decisão aprovada:** manter os dados financeiros do formulário no dispositivo.
- **RAP-20 — Decisão aprovada:** não usar analytics com cookies.
- **RAP-21 — Decisão aprovada:** não usar serviços externos para os cálculos.
- **RAP-22 — Decisão aprovada:** não exigir conta.

## 17. Métricas de sucesso e decisão sobre pesquisa

### Plano de validação originalmente aprovado — substituído

- Entrevistar de 8 a 10 potenciais usuários.
- Testar o protótipo com pelo menos 5 pessoas.
- Confirmar que pelo menos 4 de 5 concluem o fluxo sem ajuda.
- Confirmar que pelo menos 4 de 5 compreendem o resultado.
- Confirmar que nenhuma pessoa interpreta o resultado como garantia.

As entrevistas devem incluir pelo menos três pessoas ligadas à produção, fabricação ou impressão 3D; três ligadas a serviços, academia, estética ou atendimento; e duas ligadas a alimentação, comércio ou outro segmento. Todas devem ter considerado um equipamento produtivo nos últimos 24 meses, buscando diversidade de experiência, familiaridade financeira, idade, dispositivos e estágio do negócio.

O teste terá cinco participantes, no máximo dois do mesmo segmento e pelo menos um com baixa familiaridade financeira. O fluxo será realizado sem instrução e seguido das três perguntas formais de compreensão.

Perguntas formais:

1. “Com suas palavras, o que significa o prazo mostrado?”
2. “Quais informações podem fazer esse resultado mudar?”
3. “Esse resultado garante retorno ou recomenda comprar? Por quê?”

A compreensão exige reconhecer o significado do prazo, a dependência dos valores informados e a ausência de garantia ou recomendação.

### Decisão posterior da fundadora

As entrevistas, o protótipo navegável e os testes moderados com participantes foram dispensados. Os critérios de 4 de 5 e de ausência de interpretação como garantia deixam de bloquear o planejamento técnico e a implementação.

Essa decisão:

- não representa validação das hipóteses de produto;
- aceita conscientemente maior risco de problemas de compreensão, utilidade e usabilidade;
- não autoriza apresentar estimativas como garantias;
- não remove testes automatizados, revisão interna ou critérios de acessibilidade;
- não remove as revisões financeira, jurídica, de privacidade e acessibilidade anteriores ao lançamento público.

### Evidências complementares — hipóteses

- Os participantes conseguem informar os dados sem recorrer a apoio especializado.
- Os três cenários são percebidos como úteis.
- O produto é considerado mais claro que a alternativa atual.
- A persistência local é suficiente para o uso inicial.

## 18. Hipóteses que precisam ser validadas

- **H1:** o problema é relevante e recorrente para o público aprovado.
- **H2:** as categorias de entrada são compreendidas.
- **H3:** o público possui ou consegue estimar os dados.
- **H4:** “venda ou serviço realizado” funciona para os três grupos.
- **H5:** os cenários de ±20% ajudam a calibrar expectativas.
- **H6:** vendas necessárias e tempo de recuperação são as respostas mais úteis.
- **H7:** “quanto ainda falta recuperar” é mais compreensível que “saldo acumulado”.
- **H8:** o aviso evita falsa certeza sem eliminar o valor percebido.
- **H9:** salvar apenas no dispositivo atende ao MVP.
- **H10:** aquisição por conteúdo e buscas pode alcançar o público.
- **H11:** recursos profissionais pagos poderão sustentar o produto futuramente.

## 19. Riscos

### Produto e compreensão

- O público pode não conhecer seus custos.
- Os três cenários podem parecer mais precisos do que são.
- Vendas necessárias pode ser interpretado sem considerar passagem do tempo e despesas mensais.
- Saldo acumulado negativo pode ser confundido com dívida.
- O limite de 60 meses pode ser interpretado como reprovação da compra.

### Financeiros para o usuário

- Demanda, preço ou custos podem variar.
- Custos não previstos podem alterar materialmente o resultado.
- Pagamento inicial não representa decisões financiadas.
- A reserva de manutenção pode ser subestimada.
- A pessoa pode agir como se a estimativa fosse garantia.

### Jurídicos e confiança

- A comunicação pode ser interpretada como recomendação.
- Avisos podem não ser suficientes ou compreendidos.
- O nome do produto pode sugerir uma resposta binária.
- Monetização futura pode criar conflito de interesse.

### Privacidade e continuidade

- Dados locais podem ser perdidos ao limpar o dispositivo ou navegador.
- Pessoas podem esperar acesso em outro dispositivo.
- Uma futura inclusão de analytics pode contrariar as expectativas iniciais.

## 20. Restrições

- Aplicação web.
- Lançamento inicial no Brasil.
- Conteúdo e interface em português brasileiro.
- Valores em real brasileiro.
- Datas de entrada no padrão brasileiro e resultados principais em mês e ano.
- Conformidade-alvo WCAG 2.2 nível AA em todas as páginas e variações responsivas do MVP.
- Operação por teclado, foco visível, rótulos e erros acessíveis, compatibilidade com leitores de tela, contraste nível AA, redimensionamento de texto a 200% e refluxo do conteúdo.
- Gráficos sempre acompanhados por resumo e tabela acessível; significado nunca dependente apenas de cor.
- Investimento considerado pago no início.
- Projeção mensal limitada a 60 meses.
- Sem recomendação ou garantia.
- Sem conta, nuvem ou transmissão dos dados financeiros.
- Sem analytics com cookies.
- Sem serviços externos para cálculos.
- Sem monetização no MVP.
- Sem financiamento no MVP.

## 21. Dependências

### Antes da implementação

- plano técnico aprovado;
- fórmulas convertidas em casos de teste automatizados;
- rastreabilidade entre requisitos, fórmulas e testes.

### Antes do lançamento público

- revisão das fórmulas por contador ou profissional financeiro;
- revisão dos termos e avisos por profissional jurídico;
- revisão de privacidade antes de qualquer analytics ou cookie.
- revisão de acessibilidade por avaliador independente.

Os responsáveis são definidos por função:

- produto e recrutamento: fundadora;
- fórmulas: contador ou profissional financeiro externo;
- termos: advogado externo;
- privacidade: profissional jurídico ou de proteção de dados;
- acessibilidade: avaliador independente;
- qualidade técnica: responsável pelo desenvolvimento.

Nomes externos podem permanecer pendentes durante o protótipo. Antes do lançamento, cada revisão deverá registrar em `docs/reviews/` o nome, a data, o escopo, as observações e a situação: aprovado, aprovado com ressalvas ou reprovado. Esses arquivos serão criados somente quando as revisões ocorrerem.

Arquivos futuros reservados:

- `financial-review.md`;
- `legal-review.md`;
- `privacy-review.md`;
- `accessibility-review.md`.

### Dependências de produto

- exemplos realistas para testar o modelo;
- revisão interna do conteúdo e dos fluxos.

## 22. Questões ainda abertas

Não restam ambiguidades funcionais conhecidas no escopo atual.

Os nomes dos revisores externos permanecem pendências operacionais permitidas durante o protótipo, não ambiguidades de produto.

## 23. Critérios para avançar

### Para iniciar a implementação

- PRD, Product Spec, Fórmulas Spec e plano técnico coerentes.
- Casos da Fórmulas Spec mapeados para testes automatizados.
- Riscos da dispensa de pesquisa registrados e aceitos.

### Para lançamento público

- fórmulas revisadas por contador ou profissional financeiro;
- termos e avisos revisados por advogado;
- privacidade revisada por profissional jurídico ou de proteção de dados;
- acessibilidade avaliada por profissional independente;
- qualidade técnica aprovada pelo responsável pelo desenvolvimento;
- testes automatizados e verificações de acessibilidade sem falhas bloqueadoras.

Entrevistas e testes com usuários não são gates do MVP por decisão da fundadora. Qualquer futura adoção de analytics ou cookies continua dependente de revisão de privacidade.

## 24. Modelo de negócio

### Hipóteses

- simulador básico gratuito;
- aquisição por conteúdo e buscas;
- recursos profissionais pagos futuramente.

### Decisão aprovada

Não haverá monetização no MVP.

## 25. Aviso obrigatório

**Decisão aprovada:** o produto deve informar, de forma visível:

> Os resultados são projeções baseadas nos valores fornecidos. Custos e variações não previstos podem alterar o resultado. Esta simulação não substitui orientação contábil, financeira ou jurídica.

O texto poderá receber ajustes decorrentes da revisão jurídica, sem perder esses significados.

## 26. Separação final de status

### Decisões aprovadas

- Público, caso prioritário, investimentos incluídos e excluídos.
- Custos iniciais e dados de operação mensal.
- Três cenários com percentuais padrão ajustáveis.
- Projeção mensal de até 60 meses e resultados exigidos.
- Financiamento fora do MVP.
- Persistência somente no dispositivo.
- Restrições de compartilhamento, conta, nuvem, PDF e e-mail.
- Comunicação condicional, aviso e expressões proibidas.
- Restrições de privacidade.
- Dispensa consciente de entrevistas e protótipo navegável.
- Revisões profissionais mantidas como gates de lançamento.
- Ausência de monetização no MVP.
- Limites e precisão das entradas.
- Regras de data, dias corridos e arredondamento.
- Saldo acumulado com gráfico, resumo e tabela acessível.
- Gestão local e rascunho automático.
- Distribuição da pesquisa e responsabilidades por função.
- Lançamento inicial no Brasil, em português brasileiro e reais.
- Conformidade-alvo WCAG 2.2 nível AA.

### Hipóteses

- Relevância e frequência do problema.
- Compreensão das entradas e resultados.
- Utilidade dos cenários.
- Suficiência da persistência local.
- Aquisição por conteúdo e buscas.
- Recursos profissionais pagos no futuro.

### Itens futuros

- Financiamento.
- Monetização e recursos profissionais.
- Conta, nuvem, compartilhamento, PDF e e-mail.
- Analytics ou cookies após revisão de privacidade.
- Análises e acompanhamentos avançados.

### Questões ainda abertas

Não restam ambiguidades funcionais conhecidas. Permanecem implementação, verificações internas e revisões profissionais. Os nomes externos ainda não foram definidos e nenhuma revisão foi realizada.
