# Projeto: Agents e Skills para Academia

Este repositorio demonstra um projeto pratico de `skills`, `agents` e `harness engineering` no contexto de **academia e planejamento de treino**. A proposta foi organizada para simular um sistema de apoio ao praticante que ajuda a montar treinos, detectar risco de sobrecarga e revisar a qualidade das recomendacoes geradas.

**Feito por Marcelo, Milton e Arthur Zanon**

## Contexto escolhido

O contexto escolhido foi **academia/fitness**, com foco em pessoas que precisam:

- organizar uma rotina semanal de treino;
- equilibrar musculacao, cardio e descanso;
- identificar risco de sobrecarga, fadiga ou inconsistencias no plano;
- receber orientacoes consistentes, auditaveis e com limites claros.

## Ferramenta utilizada

O projeto foi estruturado pensando no **Codex**, mas as convencoes tambem se inspiram em estruturas como `.codex`, `.claude`, `AGENTS.md` e skills modulares.

## Estrutura do repositorio

- [AGENTS.md](/Users/marcelodacostatelles/Documents/AgenticIA/AGENTS.md)
- [skills/workout-plan-generator/SKILL.md](/Users/marcelodacostatelles/Documents/AgenticIA/skills/workout-plan-generator/SKILL.md)
- [skills/training-load-risk-checker/SKILL.md](/Users/marcelodacostatelles/Documents/AgenticIA/skills/training-load-risk-checker/SKILL.md)
- [agents/fitness-goal-orchestrator.md](/Users/marcelodacostatelles/Documents/AgenticIA/agents/fitness-goal-orchestrator.md)
- [agents/training-quality-auditor.md](/Users/marcelodacostatelles/Documents/AgenticIA/agents/training-quality-auditor.md)
- [docs/grill-me-session.md](/Users/marcelodacostatelles/Documents/AgenticIA/docs/grill-me-session.md)
- [examples/usage.md](/Users/marcelodacostatelles/Documents/AgenticIA/examples/usage.md)
- [harness/rubric.md](/Users/marcelodacostatelles/Documents/AgenticIA/harness/rubric.md)
- [harness/scenarios.json](/Users/marcelodacostatelles/Documents/AgenticIA/harness/scenarios.json)
- [scripts/validate-harness.mjs](/Users/marcelodacostatelles/Documents/AgenticIA/scripts/validate-harness.mjs)

## Skills criadas

1. `workout-plan-generator`
   Gera um plano semanal de treino com divisao de grupos musculares, distribuicao de esforco e justificativa.

2. `training-load-risk-checker`
   Analisa risco de sobrecarga, recuperacao insuficiente, volume incoerente e conflitos com restricoes fisicas.

## Agents criados

1. `fitness-goal-orchestrator`
   Recebe o contexto do praticante, escolhe quais skills usar e monta uma resposta final integrada.

2. `training-quality-auditor`
   Revisa a saida gerada por outros agentes ou skills, checando clareza, aderencia ao contexto e limites de seguranca.

## Uso da skill de referencia grill-me

A skill `grill-me` foi utilizada como referencia de brainstorming para stress-test da ideia do projeto. A sessao resultante esta registrada em [docs/grill-me-session.md](/Users/marcelodacostatelles/Documents/AgenticIA/docs/grill-me-session.md).

Referencia consultada:

- [mattpocock/skills - grill-me](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md)

## Harness engineering

O harness do projeto inclui:

- definicao de contexto em [AGENTS.md](/Users/marcelodacostatelles/Documents/AgenticIA/AGENTS.md);
- cenarios de avaliacao em [harness/scenarios.json](/Users/marcelodacostatelles/Documents/AgenticIA/harness/scenarios.json);
- rubrica de qualidade em [harness/rubric.md](/Users/marcelodacostatelles/Documents/AgenticIA/harness/rubric.md);
- validacao automatizada de consistencia com `npm test`.

## Como testar

```bash
npm test
```

O teste verifica se:

- todas as skills possuem metadados e secoes obrigatorias;
- todos os agents possuem metadados, limites e exemplos de uso;
- todos os cenarios do harness apontam para agents e skills existentes.

## Reflexao curta

O que funcionou bem:

- a separacao entre skills especializadas e agents orquestradores deixou o projeto modular;
- o uso de uma rubrica tornou a avaliacao mais objetiva;
- a sessao `grill-me` ajudou a sair de uma ideia generica para um recorte claro.

Limitacoes:

- a validacao automatizada ainda mede estrutura e cobertura, nao qualidade semantica profunda;
- os exemplos de teste sao simulados, sem chamada real a modelo ou API.

Possiveis evolucoes:

- adicionar avaliacao automatica de saidas usando LLM-as-a-judge;
- registrar historico de execucao e metricas por cenario;
- incluir historico de treino, preferencias de exercicios e restricoes fisicas com mais detalhe.
