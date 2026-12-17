# SC40 — 40 decisões preliminares (não homologação)

Candidato `845d900ed7c04f8336245efb84533a4f30137395`, método main `6c879a6bc419f7b067db2d9488d90933d18d3cb6`, PR #22 draft `4fff8fcb2625b95e45b8e159899d383749c73149`. N/A preliminar requer revisão antes de promover. Não se trata de parecer jurídico. Responsáveis por papel: SECURITY/DEV para controles técnicos, RELEASE para configuração, titular/responsável jurídico para obrigações formais. Execução real limitada ao CI e leitura de configuração. Nenhum gate global aprovado com base nesta tabela.

| ID | Controle | Estado | Observação |
|---|---|---|---|
| SC40-01 | Autenticação | N/A preliminar | Worker não tem autenticação ou contas; não atestar sistemas vinculados. |
| SC40-02 | Controle de acesso | PARTIAL | Rotas públicas, GET/HEAD e allowlist de assets testadas; revisão de escopo ainda pendente. |
| SC40-03 | Criptografia de dados | N/A preliminar | Sem armazenamento próprio; dados/termos de operadores externos não auditados. |
| SC40-04 | HTTPS/TLS | PARTIAL | URL workers.dev HTTPS aberta via Browser Rendering; auditoria TLS específica NOT_RUN. |
| SC40-05 | Hashing de senhas | N/A preliminar | Nenhum campo de senha, conta ou endpoint de login. |
| SC40-06 | SQL injection | N/A preliminar | Nenhuma base/binding SQL nem entrada SQL. |
| SC40-07 | XSS/CSRF | PARTIAL | CSP self, form-action none, texto via textContent e encode; bateria completa AVT NOT_RUN. |
| SC40-08 | Rate limiting | NOT_RUN | Configuração e limites de abuso não comprovados. |
| SC40-09 | Proteção de APIs | PARTIAL | GET/HEAD e rotas inválidas testadas; sem API de negócio escrita. |
| SC40-10 | Dependências | PARTIAL | Sem dependência runtime nova; Playwright CI fixado; auditoria de cadeia completa NOT_RUN. |
| SC40-11 | Política de privacidade | BLOCKED | Aviso de rascunho local existe, política formal e operador não validados. |
| SC40-12 | Bases legais | BLOCKED | Análise jurídica não realizada. |
| SC40-13 | Minimização | PARTIAL | Formulário local não transmite; nenhum binding; QA sintético. |
| SC40-14 | Finalidades | PARTIAL | Texto local e CTA mailto explícitos; não substitui política formal. |
| SC40-15 | Consentimento | NOT_RUN | Sem tracker criado; revisar obrigação e navegação externa. |
| SC40-16 | Cookies | PARTIAL | Sem cookie emitido no código novo; preferência localStorage; inspeção runtime completa NOT_RUN. |
| SC40-17 | Direitos do titular | BLOCKED | Não declarar política ou processo não comprovado. |
| SC40-18 | Exclusão | NOT_RUN | Sem persistência de briefing; dados do provedor não inventariados. |
| SC40-19 | Retenção | BLOCKED | Retenção de operador/observabilidade não comprovada. |
| SC40-20 | Contratos operadores | BLOCKED | Não houve revisão contratual. |
| SC40-21 | Termos de uso | BLOCKED | Termos formais não homologados. |
| SC40-22 | Transparência de preços | N/A preliminar | Nenhum preço anunciado ou checkout. |
| SC40-23 | Cobranças | N/A preliminar | Nenhum fluxo de cobrança. |
| SC40-24 | Cancelamento | N/A preliminar | Nenhuma assinatura comercial. |
| SC40-25 | Reembolso | N/A preliminar | Nenhuma compra ou cobrança. |
| SC40-26 | Identificação fornecedor | PARTIAL | Marca e equipe e contato públicos; identificação jurídica não verificada. |
| SC40-27 | Publicidade | PARTIAL | Três casos reais; sem ganhos inventados; revisão comercial integral pendente. |
| SC40-28 | Depoimentos | N/A preliminar | Nenhum review, rating ou depoimento fictício. |
| SC40-29 | Licenças | BLOCKED | Capturas autorizadas do projeto; mídia incorporada e referências upstream não certificadas integralmente. |
| SC40-30 | Transparência IA | NOT_RUN | Não afirmar autoria humana ou licença; revisão de exigência formal pendente. |
| SC40-31 | Backups | PARTIAL | Baseline v23 e versão histórica identificados; restauração real NOT_RUN. |
| SC40-32 | Logs | NOT_RUN | Configuração e retenção de logs não validadas. |
| SC40-33 | Monitoramento | NOT_RUN | Sem prova operacional. |
| SC40-34 | Incidentes | NOT_RUN | Processo real não comprovado. |
| SC40-35 | Notificação incidente | BLOCKED | Revisão jurídica/operacional não comprovada. |
| SC40-36 | Testes segurança | PARTIAL | Testes negativos HTTP e validação formulário local executados; AVT14 integral NOT_RUN. |
| SC40-37 | Revisão código | PARTIAL | Correção seletor ARIA e reteste; revisão independente não comprovada. |
| SC40-38 | Privilégios administrativos | N/A preliminar | Sem área administrativa no Worker; privilégios da plataforma não auditados. |
| SC40-39 | Vulnerabilidades | NOT_RUN | Não foi executado scanner completo. |
| SC40-40 | Conformidade | BLOCKED | CG/ACT e auditoria integral não aprovados. |

AVT14 integral: NOT_RUN. Os testes negativos de rotas, método, nomes herdados, input curto e whitespace são evidência parcial, não substituem todas as famílias. Nenhum ataque em produção. Sem envio de mensagem real.
