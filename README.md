![Nexus7 Dev Studio](assets/brand/nexus7-repo-banner.svg)

# Nexus7 Dev Studio

Estudio boutique de software para empresas que precisam de entrega tecnica clara, execucao responsavel e produtos digitais prontos para operar.

A Nexus7 Dev Studio organiza, projeta e implementa produtos digitais com foco em tres frentes: aquisicao de demanda, operacao interna e integracao entre sistemas. Trabalhamos de forma enxuta por escolha: menos camada comercial, mais contato direto com quem define arquitetura, escreve codigo e sustenta a entrega.

Este repositorio e a base publica da Nexus7. Aqui concentramos posicionamento, servicos, projetos publicados e estudos de caso para que um cliente entenda rapidamente como pensamos, como executamos e onde geramos valor.

Agora a base tambem inclui a vitrine principal em codigo, pronta para servir como landing institucional do estudio.

## Vitrine em codigo

Arquivos principais da vitrine:

- `index.html`
- `styles/main.css`
- `scripts/site-data.js`
- `scripts/components.js`
- `scripts/main.js`
- `serve.ps1`

Essa camada transforma o repositorio em uma peca de apresentacao real, e nao apenas em documentacao textual.

## O que um cliente encontra aqui

- Posicionamento e proposta de valor da Nexus7.
- Servicos com escopo claro e aderencia a negocio.
- Projetos reais publicados pelos socios do estudio.
- Estrutura de documentacao pronta para receber novos cases sem virar bagunca.

## Como nos posicionamos

- Pequenos por escolha, tecnicos por default.
- Foco em software sob medida, nao em "fazemos tudo".
- Decisoes documentadas, escopo claro e arquitetura sustentavel.
- Relacao direta com quem entrega, sem ruido de repasse.

Mais contexto:

- [Posicionamento do estudio](docs/posicionamento.md)
- [Diagnostico estrategico e o que nao repetir da 404 Devs](docs/diagnostico-estrategico.md)
- [Arquitetura do repositorio](docs/arquitetura-do-repositorio.md)

## Servicos

- Landing pages e websites orientados a conversao.
- Sistemas web, paineis administrativos e ferramentas internas.
- APIs, integracoes e automacoes para fluxos operacionais.
- Evolucao tecnica, reestruturacao e sustentacao de produto.

Detalhamento completo:

- [Catalogo de servicos](services/README.md)

## Projetos publicados

### Centro de Estetica Katia Tiso

Landing page mobile-first para captacao de leads via WhatsApp e formulario, com base estatica modular e pronta para integracao.

- [Resumo do projeto](projects/centro-de-estetica-katia-tiso.md)
- [Estudo de caso](case-studies/centro-de-estetica-katia-tiso.md)
- [Repositorio publico](https://github.com/CristianoRFB/landing-page-clinica-estetica)

### Lan House Manager

Base de sistema cliente/servidor com operacao offline, regras de negocio por perfil e preparacao para painel administrativo centralizado.

- [Resumo do projeto](projects/lan-house-manager.md)
- [Estudo de caso](case-studies/lan-house-manager.md)
- [Repositorio publico](https://github.com/CristianoRFB/Lan-House)

## Como trabalhamos

1. Diagnostico do contexto, escopo e restricoes.
2. Definicao da arquitetura e do plano de entrega por fase.
3. Implementacao com clareza de stack, criterio tecnico e manutencao futura.
4. Validacao, publicacao e sustentacao com documentacao minima necessaria.

## Estrutura deste repositorio

```text
.
|-- index.html
|-- serve.ps1
|-- assets/
|   `-- brand/
|-- case-studies/
|-- docs/
|-- projects/
|-- scripts/
|-- services/
`-- styles/
```

- `docs/`: diagnostico, posicionamento, arquitetura editorial e melhorias.
- `services/`: forma de apresentar a oferta da Nexus7 sem linguagem generica.
- `projects/`: resumos executivos dos projetos publicados.
- `case-studies/`: versoes mais completas, com problema, solucao e decisoes tecnicas.
- `assets/`: identidade visual e elementos reutilizaveis do repositorio.
- `scripts/`: dados e componentes da vitrine publica.
- `styles/`: linguagem visual e sistema de layout da landing.

## Como rodar localmente

Como a vitrine usa modulos ES no navegador, o ideal e servir a raiz do repositorio por um servidor local.

### Opcao 1

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

### Opcao 2

```powershell
py -m http.server 5500
```

Depois, abra:

- [http://localhost:5500](http://localhost:5500)

## O que nao vamos fazer para parecer profissionais

- Depoimento ficticio.
- Numero inventado.
- Stack inflada sem relacao com a entrega.
- Design chamativo sem explicar valor de negocio.
- Case sem contexto, solucao e decisao tecnica.

## Proximo passo

Se a sua empresa precisa tirar um produto do papel, organizar uma base tecnica existente ou publicar uma entrega digital com mais clareza, a Nexus7 Dev Studio pode estruturar o projeto com escopo objetivo e execucao direta.

Canais comerciais oficiais devem ser vinculados aqui antes da divulgacao ampla do repositorio:

- GitHub: [Nexus7-DevStudio](https://github.com/Nexus7-DevStudio)
- Fiverr: `adicionar perfil oficial`
- 99Freelas: `adicionar perfil oficial`
- E-mail comercial: `adicionar canal oficial`

## Portifolio https://nexus7-devstudio.github.io/nexus7-portifolio/


## Worker Nexus7 — evolução R14 (candidato)

A landing estática descrita acima é histórica e não representa automaticamente o código ativo na Cloudflare. O destino oficial é [nexus7-dev-studio.on7.workers.dev](https://nexus7-dev-studio.on7.workers.dev/). A reconstrução em `worker/r14-authorial/` importa a v2 recuperada e preserva a identidade azul e a logo. Estado: candidato em homologação, não publicado no oficial. O rascunho é local; contato abre o aplicativo de e-mail.

Capturas públicas atualizadas em 17/12/2026 (direitos de mídia ainda pendentes de homologação):

| InfoCursos | StatLab | Granja |
|---|---|---|
| ![InfoCursos](reference/captures/infocursos-desktop.webp) | ![StatLab](reference/captures/statlab-desktop.webp) | ![Granja](reference/captures/granja-desktop.webp) |

[Manifesto das capturas](reference/captures/manifest.json) · [Proveniência v2](reference/v2/manifest.json) · [Status R14](docs/rfb/PROGRESS.md) · [Testes reais](https://github.com/Nexus7-DevStudio/nexus7-portifolio/actions/runs/50078051414)


## R15 — candidato comercial
Evolução incremental da R14 com catálogo real, contextos de aplicação, engenharia, timeline, FAQ e CTA de contato. [Homologação](https://nexus7-dev-studio-r05.on7.workers.dev/) v19; [CI](https://github.com/Nexus7-DevStudio/nexus7-portifolio/actions/runs/50083579647) PASS. [Relatório e limites](docs/rfb/R15-REPORT.md). Não é release oficial; capturas de projetos acima continuam sendo a evidência histórica R14, não screenshots do layout R15.


## R16 — candidato de motion
Galeria espacial e timeline narrativa; [homologação v21](https://nexus7-dev-studio-r05.on7.workers.dev/) · [CI](https://github.com/Nexus7-DevStudio/nexus7-portifolio/actions/runs/50092615575) · [relatório](docs/rfb/R16-REPORT.md). Não é release oficial. As capturas históricas R14 não são evidências de revisão visual integral R16.
