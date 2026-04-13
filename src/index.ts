import { program } from 'commander';
import chalk from 'chalk'; // 用來幫終端機文字上色，增加樂趣

program
  .name('leet-gen')
  .description('A CLI tool to generate LeetCode solution workspace.')
  .version('1.0.0');

// 建立一個測試用的 ping 指令
program
  .command('ping')
  .description('測試 CLI 架構是否正常運行')
  .action(() => {
    console.log(chalk.green.bold('Pong! 🏓 Leet-Gen CLI 基礎架構運作正常！'));
  });

// 解析終端機輸入的參數
program.parse(process.argv);