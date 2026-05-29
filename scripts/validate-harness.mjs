import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

async function walk(dir, matcher) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        return walk(fullPath, matcher);
      }
      return matcher(fullPath) ? [fullPath] : [];
    })
  );

  return files.flat();
}

function parseFrontmatter(content) {
  if (!content.startsWith("---\n")) {
    return null;
  }

  const end = content.indexOf("\n---\n", 4);
  if (end === -1) {
    return null;
  }

  const block = content.slice(4, end).trim();
  const data = {};

  for (const line of block.split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) {
      continue;
    }

    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    data[key] = value;
  }

  return data;
}

async function ensureFile(pathname) {
  await stat(pathname);
}

async function validateSkill(file) {
  const content = await readFile(file, "utf8");
  const frontmatter = parseFrontmatter(content);
  const headings = [
    "## Responsabilidade",
    "## Entradas",
    "## Saidas",
    "## Limites",
    "## Exemplo de uso"
  ];

  if (!frontmatter?.name || !frontmatter?.description) {
    throw new Error(`Skill sem frontmatter completo: ${file}`);
  }

  for (const heading of headings) {
    if (!content.includes(heading)) {
      throw new Error(`Skill sem secao obrigatoria (${heading}): ${file}`);
    }
  }
}

async function validateAgent(file) {
  const content = await readFile(file, "utf8");
  const frontmatter = parseFrontmatter(content);
  const headings = [
    "## Responsabilidades",
    "## Entradas",
    "## Saidas",
    "## Skills que utiliza",
    "## Limites",
    "## Exemplo de uso"
  ];

  if (!frontmatter?.name || !frontmatter?.description) {
    throw new Error(`Agent sem frontmatter completo: ${file}`);
  }

  for (const heading of headings) {
    if (!content.includes(heading)) {
      throw new Error(`Agent sem secao obrigatoria (${heading}): ${file}`);
    }
  }
}

async function validateScenarios(skillFiles, agentFiles) {
  const scenarioPath = path.join(root, "harness", "scenarios.json");
  await ensureFile(scenarioPath);

  const skillNames = new Set();
  const agentNames = new Set();

  for (const file of skillFiles) {
    const content = await readFile(file, "utf8");
    const frontmatter = parseFrontmatter(content);
    skillNames.add(frontmatter.name);
  }

  for (const file of agentFiles) {
    const content = await readFile(file, "utf8");
    const frontmatter = parseFrontmatter(content);
    agentNames.add(frontmatter.name);
  }

  const scenarios = JSON.parse(await readFile(scenarioPath, "utf8"));

  for (const scenario of scenarios.scenarios) {
    if (!agentNames.has(scenario.agent)) {
      throw new Error(`Scenario referencia agent inexistente: ${scenario.agent}`);
    }

    for (const skill of scenario.skills) {
      if (!skillNames.has(skill)) {
        throw new Error(`Scenario referencia skill inexistente: ${skill}`);
      }
    }

    if (!Array.isArray(scenario.acceptance_criteria) || scenario.acceptance_criteria.length === 0) {
      throw new Error(`Scenario sem acceptance criteria: ${scenario.id}`);
    }
  }
}

async function main() {
  const skillFiles = await walk(path.join(root, "skills"), (file) => file.endsWith("SKILL.md"));
  const agentFiles = await walk(path.join(root, "agents"), (file) => file.endsWith(".md"));

  if (skillFiles.length < 2) {
    throw new Error("O projeto precisa de pelo menos 2 skills.");
  }

  if (agentFiles.length < 2) {
    throw new Error("O projeto precisa de pelo menos 2 agents.");
  }

  await Promise.all(skillFiles.map(validateSkill));
  await Promise.all(agentFiles.map(validateAgent));
  await validateScenarios(skillFiles, agentFiles);

  console.log("Harness validado com sucesso.");
  console.log(`Skills encontradas: ${skillFiles.length}`);
  console.log(`Agents encontrados: ${agentFiles.length}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
