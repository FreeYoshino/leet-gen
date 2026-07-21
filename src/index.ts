import { program } from 'commander';
import chalk from 'chalk';
import { genCommand, GenOptions } from './commands/gen.js';
import { getCommand } from './commands/get.js';

program
  .name('leet-gen')
  .description('A CLI tool to generate LeetCode solution workspace.')
  .version('1.0.0');

// 子命令: leet-gen gen <input> - 生成LeetCode題目解題工作區
program
  // 設置 gen 命令為默認命令，當用戶不指定子命令時，將執行 gen 命令
  .command('gen <input>', { isDefault: true })
  .description('Generate a LeetCode solution workspace for the given problem.')
  .argument('<input>', 'LeetCode problem URL or slug (e.g., two-sum)')
  .option(
    '-o, --output <directory>',
    'Output directory for the generated workspace',
  )
  .action(async (input: string, options: GenOptions) => {
    try {
      await genCommand(input, options);
    } catch (error) {
      console.error(chalk.red(`Error:`));
      if (error instanceof Error) {
        console.error(chalk.red(error.message));
      }
    }
  });

// 子命令: leet-gen get <input> - 獲取LeetCode題目詳細資訊
program
  .command('get <input>')
  .description('Fetch detailed information for a LeetCode problem.')
  .argument('<input>', 'LeetCode problem URL or slug (e.g., two-sum)')
  .action(async (input: string) => {
    try {
      await getCommand(input);
    } catch (error) {
      console.error(chalk.red(`Error:`));
      if (error instanceof Error) {
        console.error(chalk.red(error.message));
      }
    }
  });

// 解析終端機輸入的參數
program.parse(process.argv);
