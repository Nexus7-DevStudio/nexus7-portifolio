# R14 — inventário tipográfico preliminar

Candidato `845d900ed7c04f8336245efb84533a4f30137395`. A v2 conserva título semanticamente h1 e ênfase Georgia. Atributo data-enter=once com entrada curta em grupos hero-copy, work-heading, project-copy, processo, contato e equipe; reduced motion desliga animação. Demais textos permanecem estáticos e legíveis; links têm foco/subscrito, controles mantêm texto, metadados e formulário não fazem animação que retarde leitura. Teste browser confirmou reduced motion e fallback no-JS.

| Grupo | Escolha | Evidência/limite |
|---|---|---|
| Marca, navegação, CTA | estático semântico, foco/hover | CI navegação e Escape |
| Hero, headings, descrição, projeto, equipe, processo, contato | TYPO-11 por grupo, serifas v2 | visual observado; geometria testada |
| Rótulos, valores e campos | estático seguro | briefing, filtros, validação e cópia testados |
| Contador e status | texto real, estático | CI; não simular métricas |
| Captions, rodapé, SVG, galeria modal | estático legível | visual parcial; verificação por ocorrência pendente |

Não há inventário auditado de 100% dos nós textuais e não há aprovação individual TYPO-01..18. TYPO-G0..3 permanecem parciais. Não inventar cobertura.
