const ora = require('ora');
const chalk = require('chalk');
const api = require('../api/npm');
const { formatBytes, formatTime, printSize } = require('../utils/format');

async function size(packageName, options = {}) {
  const spinner = ora(`获取 ${packageName} 大小信息...`).start();
  
  try {
    const version = options.version || 'latest';
    const data = await api.getPackageSize(packageName, version);
    
    spinner.stop();
    
    console.log('\n' + chalk.bold.blue(`📦 ${packageName}@${version}`));
    console.log(chalk.gray('─'.repeat(40)));
    
    console.log(chalk.bold('\n大小分析:'));
    console.log(`  ${chalk.cyan('Minified:')}    ${printSize(data.size)}`);
    console.log(`  ${chalk.cyan('Gzipped:')}     ${printSize(data.gzip)}`);
    
    // 详细信息
    if (data.dependencySizes) {
      console.log(chalk.bold('\n依赖构成:'));
      const top5 = data.dependencySizes
        .sort((a, b) => b.approximateSize - a.approximateSize)
        .slice(0, 5);
      
      top5.forEach(dep => {
        const percent = ((dep.approximateSize / data.size) * 100).toFixed(1);
        console.log(`  ${chalk.cyan(dep.name.padEnd(20))} ${formatBytes(dep.approximateSize).padStart(10)} (${percent}%)`);
      });
    }
    
    console.log('\n' + chalk.gray(`下载时间估算: ${formatTime(data.time * 1000)}`));
    console.log('');
    
  } catch (error) {
    spinner.fail(`获取失败: ${error.message}`);
    process.exit(1);
  }
}

module.exports = size;
