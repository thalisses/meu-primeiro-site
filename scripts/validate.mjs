import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "index.html",
  "style.css",
  "script.js",
  "exemplo/index.html",
  "exemplo/style.css",
  "exemplo/script.js",
  "exemplo/assets/profile-placeholder.svg",
];

await Promise.all(requiredFiles.map((file) => access(file)));

const html = await readFile("index.html", "utf8");
const requiredSnippets = [
  'lang="pt-BR"',
  'href="style.css"',
  'src="script.js"',
];

const missingSnippets = requiredSnippets.filter((snippet) => !html.includes(snippet));

if (missingSnippets.length > 0) {
  throw new Error(`index.html não contém: ${missingSnippets.join(", ")}`);
}

const bodyContent = html
  .match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]
  .replace(/<!--[\s\S]*?-->/g, "")
  .trim();

if (bodyContent) {
  console.log("Site do aluno em construção: conteúdo encontrado em index.html.");
} else {
  console.log("Ponto de partida vazio validado.");
}

const exampleHtml = await readFile("exemplo/index.html", "utf8");
const exampleSnippets = ["<header", "<main", "<footer", "alt="];
const missingExampleSnippets = exampleSnippets.filter((snippet) => !exampleHtml.includes(snippet));

if (missingExampleSnippets.length > 0) {
  throw new Error(`exemplo/index.html não contém: ${missingExampleSnippets.join(", ")}`);
}

console.log("Exemplo completo validado com sucesso.");