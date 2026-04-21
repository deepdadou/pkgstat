const ora = require('ora');
const chalk = require('chalk');
const api = require('../api/npm');
const { formatBytes, formatTime, printSize, printTree, formatNumber } = require('../utils/format');

async function analyze(packageName, options = {}) {
  const spinner = ora(`分析 ${packageName}...`).start();
  
  try {
    const version = options.version || 'latest';
    
    // 并行获取所有数据
    const [sizeData, downloadsData, packageInfo] = await Promise.all([
      api.getPackageSize(packageName, version).catch(() => null),
      api.getDownloads(packageName, 'last-month').catch(() => null),
      api.getPackageInfo(packageName).catch(() => null)
    ]);
    
    spinner.stop();
    
    console.log('\n' + chalk.bold.blue(`📦 ${packageName}`));
    console.log(chalk.gray('─'.repeat(50)));
    
    // 大小信息
    if (sizeData) {
      console.log(chalk.bold('\n📊 大小分析'));
      console.log(`  Minified:   ${printSize(sizeData.size)}`);
      console.log(`  Gzipped:    ${printSize(sizeData.gzip)}`);
      console.log(`  Download:   ${formatTime(sizeData.time * 1000)}`);
    }
    
    // 下载量
    if (downloadsData && downloadsData.downloads) {
      console.log(chalk.bold('\n📥 下载量 (最近30天)'));
      console.log(`  ${formatNumber(downloadsData.downloads)} 次下载`);
    }
    
    // 基本信息
    if (packageInfo) {
      const latest = packageInfo['dist-tags']?.latest || 'unknown';
      const info = packageInfo.versions?.[latest] || {};
      
      console.log(chalk.bold('\n📋 基本信息'));
      console.log(`  版本:       ${chalk.green(latest)}`);
      console.log(`  许可证:     ${info.license || 'N/A'}`);
      console.log(`  描述:       ${packageInfo.description || 'N/A'}`);
      
      if (info.dependencies && Object.keys(info.dependencies).length > 0) {
        console.log(chalk.bold('\n🌳 直接依赖'));
        Object.entries(info.dependencies).forEach(([name, ver]) => {
          console.log(`  ${chalk.cyan(name)} ${chalk.gray(ver)}`);
        });
      }
    }
    
    console.log('');
    
  } catch (error) {
    spinner.fail(`分析失败: ${error.message}`);
    process.exit(1);
  }
}

module.exports = analyze;
