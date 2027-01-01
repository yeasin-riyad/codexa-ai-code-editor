
const languageMap = {
  js: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  ts: "typescript",
  tsx: "typescript",
  html: "html",
  htm: "html",
  css: "css",
  scss: "scss",
  less: "less",
  json: "json",
  md: "markdown",
  py: "python",
  java: "java",
  cpp: "cpp",
  c: "c",
  h: "c",
  go: "go",
  rs: "rust",
  php: "php",
  sql: "sql",
  xml: "xml",
  yaml: "yaml",
  yml: "yaml",
  sh: "shell",
  bash: "shell",
  txt: "plaintext",
  env: "plaintext",
  vue: "html",
  svelte: "html",
  graphql: "graphql",
  dockerfile: "dockerfile",
};

export const getFileInfo = (filename) => {
  const trimmedName = filename.trim();
  const lowerName = trimmedName.toLowerCase();

  // Handle special filenames
  if (lowerName === "dockerfile") {
    return {
      extension: "",
      language: "dockerfile",
    };
  }

  const lastDotIndex = trimmedName.lastIndexOf(".");

  const extension =
    lastDotIndex > 0
      ? trimmedName.slice(lastDotIndex + 1).toLowerCase()
      : "";

  return {
    extension,
    language: languageMap[extension] || "plaintext",
  };
};
