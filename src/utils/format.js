const chalk = require('chalk');

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatNumber(num) {
  return num.toLocaleString();
}

function formatTime(ms) {
  if (!ms || isNaN(ms)) return 'N/A';
  if (ms < 1000) return `${ms.toFixed(0)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

function printSize(size) {
  if (size < 10 * 1024) return chalk.green(formatBytes(size));
  if (size < 100 * 1024) return chalk.yellow(formatBytes(size));
  return chalk.red(formatBytes(size));
}

function printDownloads(downloads) {
  if (downloads > 1000000) return chalk.green(formatNumber(downloads));
  if (downloads > 100000) return chalk.yellow(formatNumber(downloads));
  return chalk.blue(formatNumber(downloads));
}

function printTree(deps, prefix = '', depth = 0, maxDepth = 2) {
  if (depth >= maxDepth || !deps || deps.length === 0) return;
  
  const last = deps.length - 1;
  deps.forEach((dep, i) => {
    const connector = i === last ? '└── ' : '├── ';
    console.log(prefix + connector + chalk.cyan(dep.name) + chalk.gray(`@${dep.version || 'latest'}`));
    if (dep.dependencies) {
      const newPrefix = prefix + (i === last ? '    ' : '│   ');
      printTree(dep.dependencies, newPrefix, depth + 1, maxDepth);
    }
  });
}

module.exports = {
  formatBytes,
  formatNumber,
  formatTime,
  printSize,
  printDownloads,
  printTree
};
