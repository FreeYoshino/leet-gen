import { program } from 'commander';
import chalk from 'chalk';
import { parseLeetCodeURL, ParsedLeetCodeURL } from './utils/parser.js';
import { fetchQuestionDetail } from './core/api.js';

program
  .name('leet-gen')
  .description('A CLI tool to generate LeetCode solution workspace.')
  .version('1.0.0');

program
  .command('get')
  .description('Fetch LeetCode question details from a URL')
  .argument('<url>', 'The LeetCode question URL')
  .action(async (url: string) => {
    try {
      console.log(chalk.white(`Fetching details for URL: ${url}`));

      console.log(chalk.yellow(`Parsing URL...`));
      const parsedURL: ParsedLeetCodeURL = parseLeetCodeURL(url);
      console.log(chalk.green(`Parsed URL successfully!`));

      const questionInfo = await fetchQuestionDetail(parsedURL.problemSlug);
      console.log(chalk.green(`Fetched question details successfully!`));
      console.log(chalk.white(`Question Info:`));
      console.log(
        chalk.white(`ID: ${questionInfo.question!.questionFrontendId}`),
      );
      console.log(chalk.white(`Title: ${questionInfo.question!.title}`));
      console.log(
        chalk.white(
          `Content: ${questionInfo.question!.content.substring(0, 100)}...`,
        ),
      );
    } catch (error) {
      console.error(chalk.red(`Error:`));
      if (error instanceof Error) {
        console.error(error.message);
      }
    }
  });
// 解析終端機輸入的參數
program.parse(process.argv);
