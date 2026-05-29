# Sessao de brainstorming com a referencia grill-me

Referencia usada: [grill-me, de mattpocock/skills](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md)

## Como a skill foi interpretada

A skill foi usada como uma tecnica de interrogacao progressiva: uma pergunta por vez, sempre tentando revelar decisoes escondidas, dependencias e pontos fracos da ideia inicial.

## Ideia inicial

"Criar um projeto com skills e agents para ajudar pessoas na academia."

## Perguntas e respostas sintetizadas

### 1. Qual problema especifico esse sistema resolve?

**Resposta:** dificuldade de montar rotina de treino coerente, com objetivo claro e recuperacao adequada.

### 2. Quem e o usuario principal?

**Resposta:** praticante iniciante ou intermediario que quer organizar os treinos, mas se perde entre meta, frequencia, tempo e restricoes fisicas.

### 3. Qual seria um fracasso claro do sistema?

**Resposta:** entregar treino generico, ignorar sinais de sobrecarga ou fingir seguranca quando houver dor ou restricao fisica relevante.

### 4. O que precisa ser separado entre skill e agent?

**Resposta:** skills devem fazer tarefas especializadas, enquanto agents devem orquestrar e revisar.

### 5. Que risco mereceria uma skill propria?

**Resposta:** excesso de volume, recuperacao insuficiente, conflito com dor ou lesao relatada e incoerencia entre objetivo e plano.

### 6. Como saber se os agents funcionaram?

**Resposta:** com cenarios de teste, rubrica de qualidade e verificacao de consistencia estrutural.

## Decisoes resultantes

- contexto final escolhido: academia e planejamento de treino;
- skills: `workout-plan-generator` e `training-load-risk-checker`;
- agents: `fitness-goal-orchestrator` e `training-quality-auditor`;
- harness: rubrica, cenarios e validador automatizado.

## Aprendizado da sessao

O uso do `grill-me` ajudou a reduzir ambiguidade. Em vez de "um agent para fitness", o projeto passou a ter um problema, usuarios, responsabilidades e criterios de avaliacao mais definidos.
