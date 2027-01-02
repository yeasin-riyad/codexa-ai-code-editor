
// Folder colors
export const getFolderColor = (folderName) => {
  const colors = {
    src: "text-blue-400",
    public: "text-yellow-400",
    assets: "text-purple-400",
    components: "text-cyan-400",
    pages: "text-green-400",
    hooks: "text-pink-400",
    utils: "text-orange-400",
    helpers: "text-orange-400",
    services: "text-indigo-400",
    api: "text-emerald-400",
    config: "text-yellow-500",
    redux: "text-violet-400",
    store: "text-violet-400",
    routes: "text-sky-400",
    controllers: "text-rose-400",
    models: "text-teal-400",
    middleware: "text-amber-400",
    uploads: "text-lime-400",
    tests: "text-green-500",
    docs: "text-blue-300",
    node_modules: "text-gray-500",
    dist: "text-gray-400",
    build: "text-gray-400",
  };

  return colors[folderName.toLowerCase()] || "text-orange-400";
};

// File colors
export const getFileColor = (filename) => {
  const name = filename.toLowerCase();

  // Special filenames
  const specialFiles = {
    "package.json": "text-yellow-400",
    "package-lock.json": "text-yellow-400",
    "yarn.lock": "text-blue-400",
    "pnpm-lock.yaml": "text-orange-400",
    "tsconfig.json": "text-blue-400",
    "vite.config.js": "text-purple-400",
    "vite.config.ts": "text-purple-400",
    "next.config.js": "text-white",
    "next.config.ts": "text-white",
    "tailwind.config.js": "text-cyan-400",
    "postcss.config.js": "text-red-400",
    ".gitignore": "text-gray-400",
    ".env": "text-yellow-400",
    "dockerfile": "text-blue-400",
    "readme.md": "text-gray-300",
    "license": "text-gray-400",
  };

  if (specialFiles[name]) {
    return specialFiles[name];
  }

  const extension = name.includes(".")
    ? name.split(".").pop()
    : "";

  const extensionColors = {
    // JavaScript
    js: "text-yellow-400",
    jsx: "text-sky-400",
    mjs: "text-yellow-400",
    cjs: "text-yellow-400",

    // TypeScript
    ts: "text-blue-400",
    tsx: "text-blue-400",

    // Web
    html: "text-orange-500",
    htm: "text-orange-500",
    css: "text-blue-400",
    scss: "text-pink-400",
    sass: "text-pink-400",
    less: "text-blue-300",

    // Data
    json: "text-yellow-400",
    yaml: "text-red-400",
    yml: "text-red-400",
    xml: "text-orange-400",
    toml: "text-gray-300",

    // Programming
    py: "text-green-400",
    java: "text-orange-400",
    c: "text-blue-400",
    cpp: "text-blue-400",
    h: "text-purple-400",
    go: "text-cyan-400",
    rs: "text-orange-500",
    php: "text-purple-400",
    rb: "text-red-400",
    swift: "text-orange-400",
    kt: "text-purple-400",

    // Other
    md: "text-gray-300",
    mdx: "text-gray-300",
    txt: "text-gray-400",
    sql: "text-blue-300",
    sh: "text-green-400",
    bash: "text-green-400",
    env: "text-yellow-400",
    svg: "text-orange-400",
    png: "text-purple-300",
    jpg: "text-purple-300",
    jpeg: "text-purple-300",
    webp: "text-purple-300",
    pdf: "text-red-400",
  };

  return extensionColors[extension] || "text-gray-400";
};
