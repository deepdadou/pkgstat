const ora = require('ora');
const chalk = require('chalk');
const api = require('../api/npm');
const { formatNumber, printDownloads } = require('../utils/format');

async function downloads(packageName, options = {}) {
  const spinner = ora(`获取 ${packageName} 下载量...`).start();
  
  try {
    const period = options.period || 'last-month';
    const periodLabel = {
      'last-day': '最近一天',
      'last-week': '最近一周',
      'last-month': '最近一月'
    }[period] || period;
    
    // 获取多个时间周期的数据
    const [daily, weekly, monthly] = await Promise.all([
      api.getDownloads(packageName, 'last-day').catch(() => ({ downloads: 0 })),
      api.getDownloads(packageName, 'last-week').catch(() => ({ downloads: 0 })),
      api.getDownloads(packageName, 'last-month').catch(() => ({ downloads: 0 }))
    ]);
    
    spinner.stop();
    
    console.log('\n' + chalk.bold.blue(`📥 ${packageName} 下载统计`));
    console.log(chalk.gray('─'.repeat(40)));
    
    console.log(chalk.bold('\n下载量:'));
    console.log(`  ${chalk.cyan('最近一天:')}  ${printDownloads(daily.downloads)}`);
    console.log(`  ${chalk.cyan('最近一周:')}  ${printDownloads(weekly.downloads)}`);
    console.log(`  ${chalk.cyan('最近一月:')}  ${printDownloads(monthly.downloads)}`);
    
    // 计算日均
    if (weekly.downloads > 0) {
      const dailyAvg = Math.round(weekly.downloads / 7);
      console.log(chalk.gray(`\n日均下载: ~${formatNumber(dailyAvg)}`));
    }
    
    console.log('');
    
  } catch (error) {
    spinner.fail(`获取失败: ${error.message}`);
    process.exit(1);
  }
}

module.exports = downloads;
