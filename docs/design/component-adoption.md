# R14 — adoção de componentes (parcial; não é RB-SEL-G3)

Candidato `845d900ed7c04f8336245efb84533a4f30137395`. Referências normativas fixadas em docs/rfb/activation-inventory.json; não declarar instalação dos repositórios ou licença de código copiado. Implementação nativa em worker/r14-authorial, sem pacote React em runtime. 

| Função | Referência | Decisão | Prova/limite |
|---|---|---|---|
| CTA real | Specular Button | ADAPT (brilho de foco/hover) | style.mjs; ação dos links/briefing testada; fidelidade ao catálogo não homologada |
| Capturas auto/mobile/PC | Rubber Segment | ADAPT | botão aria-pressed e troca de src, CI |
| Navegação agrupada | Branched Menu | ADAPT | disclosure mobile, Escape e destino, CI |
| Título original | Tech Text/serifas | EXCEPTION_PROPOSED | caixa/canvas anteriores descaracterizavam v2; texto estático imediatamente legível, sujeito à matriz integral |
| Galeria | Circular Carousel | EXCEPTION_PROPOSED | modal sequencial, setas e Escape, CI; opção 3D anterior não foi transplantada; validar equivalência antes de release |
| Fundo | Line Spiral / Ghost Fibers | EXCEPTION_PROPOSED | v2 usa diagrama e fundo claro sem motor de partículas; preservar assinatura original |
| Avaliação, pagamento, capacidade/telemetria | Peek Rating, Slide Commit, ActivityRibbon, ContextMeter, BellToggle | NO_MATCH preliminar | sem avaliação, cobrança, assinatura, capacidade ou notificação real. Não criar função fictícia |
| Feedback | Status Mark, SwipeToast | ADAPT parcial | status textual aria-live e cópia testada; gesto de dispensa não implementado |
| Processo | ChapterRail/Stepper | ADAPT parcial | etapas nativas com details; observação/hover, não homologado em todas as condições |
| Holo Card | Holo Card | EXCEPTION_PROPOSED | sem mascote autorizado; uso de captura real |
| FoldSend | FoldSend | NO_MATCH preliminar | mailto abre aplicativo externo, não há envio/retorno de backend |

Catálogo completo e justificativas por item ainda pendentes. Nenhuma exceção considerada aprovada por autodeclaração.
