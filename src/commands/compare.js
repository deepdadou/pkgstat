const ora = require('ora');
const chalk = require('chalk');
const Table = require('cli-table');
const api = require('../api/npm');
const { formatBytes, formatNumber, printSize, printDownloads } = require('../utils/format');

async function compare(pkg1, pkg2) {
  const spinner = ora(`对比 ${pkg1} vs ${pkg2}...`).start();
  
  try {
    const [data1, data2, dl1, dl2] = await Promise.all([
      api.getPackageSize(pkg1).catch(() => null),
      api.getPackageSize(pkg2).catch(() => null),
      api.getDownloads(pkg1, 'last-month').catch(() => ({ downloads: 0 })),
      api.getDownloads(pkg2, 'last-month').catch(() => ({ downloads: 0 }))
    ]);
    
    spinner.stop();
    
    console.log('\n' + chalk.bold.blue(`⚖️  ${pkg1} vs ${pkg2}`));
    console.log(chalk.gray('─'.repeat(60)));
    
    if (!data1 || !data2) {
      console.log(chalk.red('无法获取部分包信息，请确认包名正确'));
      return;
    }
    
    // 对比表格
    const table = new Table({
      head: ['指标', pkg1, pkg2, '差异'],
      style: { head: ['cyan', 'bold'] }
    });
    
    // 大小对比
    const sizeDiff = data1.size - data2.size;
    const gzipDiff = data1.gzip - data2.gzip;
    const dlDiff = dl1.downloads - dl2.downloads;
    
    table.push(
      ['Minified', formatBytes(data1.size), formatBytes(data2.size), 
       sizeDiff > 0 ? chalk.red(`+${formatBytes(Math.abs(sizeDiff))}`) : chalk.green(`-${formatBytes(Math.abs(sizeDiff))}`)],
      ['Gzipped', formatBytes(data1.gzip), formatBytes(data2.gzip),
       gzipDiff > 0 ? chalk.red(`+${formatBytes(Math.abs(gzipDiff))}`) : chalk.green(`-${formatBytes(Math.abs(gzipDiff))}`)],
      ['下载量(30天)', formatNumber(dl1.downloads), formatNumber(dl2.downloads),
       dlDiff > 0 ? chalk.green(`+${formatNumber(Math.abs(dlDiff))}`) : chalk.red(`-${formatNumber(Math.abs(dlDiff))}`)]
    );
    
    console.log(table.toString());
    
    // 结论
    console.log(chalk.bold('\n📊 结论:'));
    
    if (data1.size < data2.size) {
      console.log(`  ${chalk.green(pkg1)} 更小 (节省 ${formatBytes(data2.size - data1.size)})`);
    } else {
      console.log(`  ${chalk.green(pkg2)} 更小 (节省 ${formatBytes(data1.size - data2.size)})`);
    }
    
    if (dl1.downloads > dl2.downloads) {
      console.log(`  ${chalk.green(pkg1)} 更受欢迎 (${formatNumber(dl1.downloads - dl2.downloads)} 更多下载)`);
    } else {
      console.log(`  ${chalk.green(pkg2)} 更受欢迎 (${formatNumber(dl2.downloads - dl1.downloads)} 更多下载)`);
    }
    
    console.log('');
    
  } catch (error) {
    spinner.fail(`对比失败: ${error.message}`);
    process.exit(1);
  }
}

module.exports = compare;
