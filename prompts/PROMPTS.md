**Mentora do Porto Digital:** Ana Borges  
**Designer:** Raysha Neide  
**Equipes:**
- **Squad Luann:** Mirella Albuquerque, Luan Marcos, Luann Flôr, Marina Mendes, Anamel Thaís, Rayane Pontes, Everton Luan e Maria Giovanna.
- **Squad Luma:** Lanna Marculino, Letícia de Carvalho Minucelli, Luma Frazão, Vitória Tayná, Giovana Monteiro, Júlia Aquino e Raysha Neide.
## 1.1 Código-Fonte e Integrações de IA:
https://github.com/giimvm/tizar
## 1.2 Documentação de Integrações de IA e Engenharia de Prompt:
### Ferramentas utilizadas
Durante o desenvolvimento da landing page da Tizar, as equipes utilizaram ferramentas de inteligência artificial generativa como apoio à implementação de componentes, à depuração de código, ao fluxo de versionamento e ao refinamento visual da interface.
Foram utilizadas quatro ferramentas principais:
- **Gemini (Google):** utilizado no desenvolvimento e refinamento de componentes específicos, na aplicação de copy fiel ao protótipo do Figma e na criação de media queries para responsividade.
- **Claude (Anthropic):** utilizado para auxiliar na implementação de seções da interface, na organização da estrutura de pastas do projeto, no tratamento de validação de formulários e no esclarecimento didático sobre React.
- **GitHub Copilot e GPT (OpenAI):** utilizados diretamente no ambiente de desenvolvimento para refinamento de componentes, revisão de código em Pull Requests, auditoria visual baseada no Style Guide e resolução de dúvidas de fluxo Git/GitHub.

## Contexto de utilização da IA
A inteligência artificial foi empregada exclusivamente como ferramenta de suporte ao desenvolvimento por parte dos squads, e não como uma funcionalidade diretamente embarcada para os visitantes da página. Seu papel foi acelerar a construção dos requisitos técnicos e assegurar a aderência ao protótipo e ao Style Guide definidos pelo design.
As principais frentes de aplicação foram:
1. **Desenvolvimento de componentes:** auxílio na estruturação modular dos componentes em React e seus respectivos arquivos CSS.
2. **Implementação de interações e validações:** apoio na construção de validações de campos em formulários, efeitos de hover em cards e navegação entre seções.
3. **Refinamento visual e fidelidade ao design:** adequação de tipografia, espaçamentos, bordas, ícones SVG, badges flutuantes e paletas de cores a partir do protótipo do Figma e do Style Guide oficial.
4. **Responsividade:** criação e revisão de media queries para garantir a adaptação adequada da interface em Desktop, Tablet e Mobile.
5. **Depuração e fluxo Git/GitHub:** diagnóstico de erros de importação de componentes, resolução de conflitos de merge e orientação sobre o fluxo de branches.
6. **Apoio à aprendizagem técnica:** explicações didáticas sobre conceitos de React, ciclo de componentes e boas práticas de escrita de código limpo e comentado.
### Engenharia de prompts
Ao longo do projeto, os integrantes estruturaram solicitações que forneciam o contexto técnico da aplicação, a estrutura de pastas do repositório, as especificações do Style Guide e o comportamento visual ou funcional esperado para cada componente isolado.
Os registros demonstram três padrões principais de abordagem:
- **Prompts orientados à implementação e fidelidade visual:** descreviam os elementos visuais, hierarquia de textos, cores, ícones e regras de layout de um componente específico com base no Figma.
- **Prompts orientados a ajuste e refinamento:** forneciam trechos de JSX e CSS já existentes para corrigir falhas pontuais de responsividade, estados de validação ou estilização.
- **Prompts orientados à depuração e aprendizagem:** apresentavam mensagens de erro do console, prints de estado da aplicação ou dúvidas sobre comandos Git para compreender a causa raiz antes de aplicar a correção.## Contexto de utilização da IA
A inteligência artificial foi empregada exclusivamente como ferramenta de suporte ao desenvolvimento por parte dos squads, e não como uma funcionalidade diretamente embarcada para os visitantes da página. Seu papel foi acelerar a construção dos requisitos técnicos e assegurar a aderência ao protótipo e ao Style Guide definidos pelo design.
As principais frentes de aplicação foram:
1. **Desenvolvimento de componentes:** auxílio na estruturação modular dos componentes em React e seus respectivos arquivos CSS.
2. **Implementação de interações e validações:** apoio na construção de validações de campos em formulários, efeitos de hover em cards e navegação entre seções.
3. **Refinamento visual e fidelidade ao design:** adequação de tipografia, espaçamentos, bordas, ícones SVG, badges flutuantes e paletas de cores a partir do protótipo do Figma e do Style Guide oficial.
4. **Responsividade:** criação e revisão de media queries para garantir a adaptação adequada da interface em Desktop, Tablet e Mobile.
5. **Depuração e fluxo Git/GitHub:** diagnóstico de erros de importação de componentes, resolução de conflitos de merge e orientação sobre o fluxo de branches.
6. **Apoio à aprendizagem técnica:** explicações didáticas sobre conceitos de React, ciclo de componentes e boas práticas de escrita de código limpo e comentado.
### Engenharia de prompts
Ao longo do projeto, os integrantes estruturaram solicitações que forneciam o contexto técnico da aplicação, a estrutura de pastas do repositório, as especificações do Style Guide e o comportamento visual ou funcional esperado para cada componente isolado.
Os registros demonstram três padrões principais de abordagem:
- **Prompts orientados à implementação e fidelidade visual:** descreviam os elementos visuais, hierarquia de textos, cores, ícones e regras de layout de um componente específico com base no Figma.
- **Prompts orientados a ajuste e refinamento:** forneciam trechos de JSX e CSS já existentes para corrigir falhas pontuais de responsividade, estados de validação ou estilização.
- **Prompts orientados à depuração e aprendizagem:** apresentavam mensagens de erro do console, prints de estado da aplicação ou dúvidas sobre comandos Git para compreender a causa raiz antes de aplicar a correção.

Alguns exemplos representativos extraídos dos registros das equipes:
| Ferramenta | Contexto | Exemplo de solicitação |
| :--- | :--- | :--- |
| **Gemini** | Construção de componente | Criar os componentes Header e Hero em React (JSX e CSS) seguindo o layout do Figma, incluindo tag superior, título com destaque em laranja, botões de CTA e moldura com selos flutuantes. |
| **Gemini** | Refinamento visual | Atualizar textos internos, bordas tracejadas, ícones SVG e selos nos cards comparativos para manter fidelidade exata ao protótipo. |
| **Gemini** | Responsividade | Revisar o Hero.css criando media queries para 1024px e 520px para adaptar a grade de métricas e os banners inferiores ao mobile sem sobrepor os badges flutuantes. |
| **GitHub Copilot / GPT** | Auditoria e Style Guide | Refinar o código JSX e CSS do componente Áreas de Atuação seguindo o Style Guide e o protótipo do Figma, ajustando grid, tipografia, proporção dos cards e efeitos de hover. |
| **Claude** | Validação de formulário | Corrigir o comportamento da validação no formulário de Contato para evitar que mensagens de erro apareçam antes de o usuário digitar ou tentar enviar os dados. |
| **Claude** | Depuração e aprendizagem | Identificar a causa da tela em branco no ambiente local e explicar de forma didática a ausência de importação no App.jsx. |
| **GitHub Copilot / GPT** | Fluxo de versionamento | Orientar sobre o envio de alterações de branches de feature para a develop via Pull Request e resolução de conflitos de merge sem comprometer a branch main. |

### Integração técnica
As ferramentas de IA foram utilizadas exclusivamente em tempo de desenvolvimento, por meio de interfaces conversacionais e extensões integradas ao editor de código. Não foram integradas APIs de inteligência artificial como OpenAI API, Anthropic API ou Google Gemini API nem frameworks de integração.
Dessa forma, a aplicação web da Tizar não executa prompts de sistema, agentes autônomos ou chamadas a modelos generativos em tempo de execução. Todo o código gerado ou sugerido foi revisado, adaptado e integrado manualmente pelos desenvolvedores.
### Validação das respostas
Nenhuma resposta gerada pelas ferramentas de IA foi incorporada automaticamente sem revisão. As equipes adotaram critérios técnicos e visuais para validar cada entrega antes de realizar o merge para a branch develop:
- comparação direta entre a renderização no navegador e as telas definidas no Figma e no Style Guide.
- verificação de interações de botões, links de navegação, estados de hover e regras de validação do formulário de contato.
- testes de visualização nas resoluções de Desktop, Tablet e Mobile.
- conferência da modularização por pastas e ausência de erros no terminal ou console do navegador.

## 1.3 Documentação e Guia de Implantação (Readme.md):
https://github.com/giimvm/tizar/blob/main/README.md
## 1.4 Versão final do repositório de prompts com rastreabilidade de alterações (ex.: Drive, Github):
## 1.5 Exemplos de prompts que falharam:
Durante o desenvolvimento da Tizar, algumas solicitações iniciais apresentaram resultados incompletos, comportamento indesejado na interface ou divergências em relação ao design esperado. Abaixo estão relatados dois casos reais registrados pelas equipes, os ajustes realizados nos prompts e a forma como os resultados foram validados.
### Exemplo 1 — Validação prematura de campos vazios no formulário de Contato
- **Ferramenta:** Claude (Anthropic).
- **Objetivo inicial:** Implementar validação em JavaScript/React no formulário da seção Contato para prevenir o envio de dados inválidos ou campos obrigatórios em branco.
- **Problema identificado:** Na primeira implementação gerada, o evento de saída de foco disparava imediatamente as mensagens de erro assim que o usuário clicava ou navegava por um campo vazio, mesmo sem ter digitado nada ou tentado enviar o formulário. Além disso, o prompt inicial não havia delimitado que o projeto contemplava apenas o front-end, levando a IA a sugerir inicialmente uma estrutura de API e banco de dados fora do escopo da entrega.
- **Ajuste do prompt:** A solicitação foi refinada com o envio de um print da tela exibindo os erros prematuros, delimitando explicitamente o escopo front-end e especificando a regra exata de interação esperada para os estados do formulário:
  > "No formulário da seção Contato, mesmo sem ter escrito nada, os campos já estão exibindo mensagens de erro ao sair deles. Ajuste a função handleBlur para que sair de um campo vazio não dispare erro automaticamente, os avisos de campo obrigatório devem aparecer apenas quando o usuário preencher um valor inválido ou clicar no botão 'Enviar mensagem' com campos obrigatórios vazios. Mantenha o escopo apenas no front-end em React, sem integração com banco de dados ou servidor externo."
- **Validação do resultado:** A equipe testou manualmente a navegação entre os campos, o preenchimento de formatos inválidos e o clique no botão de envio com campos vazios. Confirmou que os avisos deixaram de aparecer prematuramente e passaram a ser exibidos apenas nos momentos adequados, mantendo o código limpo e aderente ao escopo do projeto.
### Exemplo 2 — Falta de especificidade e divergências visuais na seção Áreas de Atuação
- **Ferramenta:** GitHub Copilot / GPT (VS Code).
- **Objetivo inicial:** Ajustar o layout e a estilização do componente AreasAtuacao para reproduzir fielmente o protótipo do Figma e o Style Guide da Tizar.
- **Problema identificado:** As solicitações iniciais foram feitas de forma genérica e sem contexto visual suficiente, por exemplo: comandos curtos do tipo "não está bom igual o figma" e "ajeita isso", além de não incluírem o Style Guide completo desde o início. Como consequência, a IA gerou versões com divergências na proporção dos cards, quebra inadequada de títulos, largura incorreta do cabeçalho da seção e perda do efeito de hover.
- **Ajuste do prompt:** O prompt foi reestruturado para incluir o código atual, o Style Guide oficial, a captura de tela do protótipo e critérios objetivos de auditoria visual e estrutural:
  > "Refatore os arquivos AreasAtuacao.jsx e AreasAtuacao.css seguindo rigorosamente o Style Guide anexo e o layout do Figma. Realize uma auditoria visual antes de alterar o código e corrija a largura máxima do cabeçalho da seção, a quebra de linha do título, a proporção uniforme dos cards no grid, o tratamento das imagens e as cores de borda e background das tags. Mantenha obrigatório o efeito de hover nos cards e entregue o JSX e o CSS completos responsivos."
- **Validação do resultado:** A validação foi realizada por meio de comparação visual lado a lado entre o navegador e o protótipo no Figma, verificando alinhamento, tipografia, paleta de cores, comportamento do hover e adaptação do grid em diferentes resoluções antes da abertura do Pull Request para a branch develop.  


### Aprendizados e critérios de validação

As experiências das duas equipes demonstraram a importância de elaborar prompts que apresentassem não apenas o resultado visual desejado, mas também os comportamentos esperados para cada componente. As instruções foram refinadas com mais detalhes sobre o contexto, os limites das alterações e os requisitos de funcionamento, reduzindo interpretações equivocadas e mudanças fora do escopo solicitado.
Como critérios de qualidade para a revisão das implementações, foram considerados:
- **Fidelidade aos requisitos:** correspondência entre os elementos e conteúdos implementados e aqueles solicitados.
- **Funcionamento:** comportamento esperado de botões, links, efeitos de hover e validação de formulários.
- **Preservação do projeto:** manutenção dos elementos visuais e funcionais que não deveriam ser alterados.
- **Responsividade:** organização e usabilidade dos componentes em diferentes tamanhos de tela.
- **Coerência visual:** alinhamento do resultado com a identidade visual e o protótipo do Figma.
Desta forma, a Inteligência Artificial atuou como uma aceleradora de produtividade e aprendizado, mas a validação técnica e a decisão final sobre cada entrega permaneceram sob responsabilidade crítica dos desenvolvedores da Tizar.




