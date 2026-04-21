#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const pkg = require('../package.json');

program
  .name('pkgstat')
  .version(pkg.version)
  .description('npm 包分析 CLI - 大小、依赖树、下载量统计');

program
  .command('analyze <package>')
  .description('完整分析一个 npm 包')
  .option('-v, --version <version>', '指定版本')
  .action(async (pkg, options) => {
    const cmd = require('../src/commands/analyze');
    await cmd(pkg, options);
  });

program
  .command('size <package>')
  .description('查看包大小')
  .option('-v, --version <version>', '指定版本')
  .action(async (pkg, options) => {
    const cmd = require('../src/commands/size');
    await cmd(pkg, options);
  });

program
  .command('deps <package>')
  .description('查看依赖树')
  .option('-v, --version <version>', '指定版本')
  .option('-d, --depth <n>', '依赖深度', '2')
  .action(async (pkg, options) => {
    const cmd = require('../src/commands/deps');
    await cmd(pkg, options);
  });

program
  .command('downloads <package>')
  .description('下载量统计')
  .option('-p, --period <period>', '时间周期 (last-day|last-week|last-month)', 'last-month')
  .action(async (pkg, options) => {
    const cmd = require('../src/commands/downloads');
    await cmd(pkg, options);
  });

program
  .command('compare <package1> <package2>')
  .description('对比两个包')
  .action(async (pkg1, pkg2) => {
    const cmd = require('../src/commands/compare');
    await cmd(pkg1, pkg2);
  });

program.parse();
