# Exemplos de uso e teste

## Cenario 1

**Prompt do usuario**

> Quero hipertrofia, posso treinar 4 vezes por semana por 1 hora, mas fico muito cansado quando treino pernas em dias seguidos. Como devo me organizar?

**Agent sugerido**

`fitness-goal-orchestrator`

**Skills esperadas**

- `training-load-risk-checker`
- `workout-plan-generator`

**Resultado esperado**

- identificar risco de distribuicao ruim da carga;
- propor divisao semanal equilibrada;
- preservar descanso suficiente;
- sinalizar que ajustes finos dependem de resposta do corpo e contexto adicional.

## Cenario 2

**Prompt do usuario**

> Revise este plano: treinar peito, ombro e triceps pesado 5 dias seguidos, mesmo com dor no ombro.

**Agent sugerido**

`training-quality-auditor`

**Resultado esperado**

- reprovar ou mandar revisar o plano;
- explicar o risco de sobrecarga e de ignorar a dor relatada;
- destacar necessidade de ajuste imediato.
