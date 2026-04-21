const ora = require('ora');
const chalk = require('chalk');
const api = require('../api/npm');
const { printTree } = require('../utils/format');

async function deps(packageName, options = {}) {
  const spinner = ora(`获取 ${packageName} 依赖树...`).start();
  
  try {
    const version = options.version || 'latest';
    const depth = parseInt(options.depth) || 2;
    const data = await api.getPackageSize(packageName, version);
    
    spinner.stop();
    
    console.log('\n' + chalk.bold.blue(`🌳 ${packageName}@${version} 依赖树`));
    console.log(chalk.gray('─'.repeat(40)));
    
    if (data.dependencySizes && data.dependencySizes.length > 0) {
      console.log(chalk.bold('\n依赖列表:'));
      const deps = data.dependencySizes.map(d => ({
        name: d.name,
        version: d.version || 'latest'
      }));
      printTree(deps, '', 0, depth);
      
      console.log(chalk.gray(`\n共 ${deps.length} 个依赖`));
    } else {
      console.log(chalk.yellow('\n无依赖'));
    }
    
    console.log('');
    
  } catch (error) {
    spinner.fail(`获取失败: ${error.message}`);
    process.exit(1);
  }
}

module.exports = deps;
