# R14 — reconstrução autoral / estado comprovado

**Candidato implementado, implantado em homologação e CI aprovado. Release oficial BLOCKED.**

- Produto: commit `845d900ed7c04f8336245efb84533a4f30137395`; PR #16 draft. Entry `worker/r14-authorial/entry.mjs`; os 2 módulos originais v2 são importados byte a byte, mais 6 módulos próprios. Não importa v23 ou v35 como design.
- Cloudflare Primary: homologação r05 v17 `77da2149-6f1f-4417-9b3b-813d10521a44`, deployment `141dfbfa-979c-414d-84bd-faad7e36755c`; paridade 8/8 módulos com GitHub confirmada. Resposta sem cache e JS executado confirmaram R14-AUTHORIAL, três projetos e contato; sem exemplos/antes-depois. A versão inicial v16 apresentou resposta antiga R11 no browser; requisição nova sem cache confirmou o candidato. Não confundir esse problema temporário com aprovação da produção.
- Produção v23 `1583b5e8-cf0d-411f-baed-7e84163a2b12` continua 100%. Nenhum merge/deploy oficial ou exclusão.
- Contratos Node e Chromium: [push exato](https://github.com/Nexus7-DevStudio/nexus7-portifolio/actions/runs/50078051414) SUCCESS; [PR merge de teste](https://github.com/Nexus7-DevStudio/nexus7-portifolio/actions/runs/50078063793) SUCCESS. Defeito data-flow/ARIA reproduzido no run 50077688310, corrigido no commit candidato e retestado. Larguras 320/360/390/768/1024/1440 sem overflow nos testes. Inspeção visual real desktop e projeto mobile no candidato anterior à correção de seletor; runtime mobile da revisão final confirmado. Sem prova de LCP/CLS/INP, leitor de tela, direitos de mídia ou homologação integral.
- Capturas reais atuais 6/6, três projetos, ambas as resoluções; ver manifesto. Não afirmar que os sistemas internos ou direitos de terceiros foram homologados.
- Escolha funcional: exemplos ilustrativos removidos conforme ordem explícita; filtros, ordenação, comparação, cópia, ampliação, galeria sequencial, contato mailto, rascunho local, download, diagrama e equipes disponíveis. Carrossel tridimensional e FAQ antigos não foram transplantados; galeria modal é alternativa funcional, e preservação integral desses elementos ainda precisa ser reconciliada no gate de regressão. Não esconder a divergência.
- ACT-2/CG1 ainda sem recibo integral comprovado; checkCompliance automatizado NOT_RUN. Matrizes abaixo documentam evidências parciais, não substituem aplicação completa das normas. SC40, AVT14, TV integral, lifecycle, RB-SEL/TYPO/NAV/UX/MOT, VSC e direitos de mídia permanecem parcialmente verificados. Sem promoção até resolver os itens obrigatórios.


## R15 — narrativa comercial
Implementada e testada em homologação v19. [Relatório da rodada](R15-REPORT.md), [direção comercial](../design/R15-COMMERCIAL.md), [CI](https://github.com/Nexus7-DevStudio/nexus7-portifolio/actions/runs/50083579647). Produção v23 preservada; release gates incompletos.


## R16 — galeria e timeline
Homologação v21, código 9fdeac661d5c1ef957e84397c2087096a59f93e1, CI PASS. [Relatório R16](R16-REPORT.md). Produção v23 preservada; liberação bloqueada por evidência obrigatória incompleta.
