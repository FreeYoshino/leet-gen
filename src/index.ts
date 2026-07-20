import { program } from 'commander';
import chalk from 'chalk';
import { parseLeetCodeURL, ParsedLeetCodeURL } from './utils/parser.js';
import { fetchQuestionDetail } from './core/api.js';
import { normalizeResponse } from './utils/normalizer.js';
import { generateWorkspace } from './core/generator.js';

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

      const normalized = normalizeResponse(questionInfo);
      console.log(chalk.green(`Normalized question details successfully!`));

      const workspacePath = await generateWorkspace(normalized, process.cwd());
      console.log(chalk.blue(`\nWorkspace ready at ${workspacePath}`));

      console.log(chalk.white(`Question Info:`));
      console.log(chalk.white(`ID: ${normalized.questionFrontendId}`));
      console.log(chalk.white(`Title: ${normalized.title}`));
      console.log(chalk.white(`Slug: ${normalized.titleSlug}`));
      console.log(
        chalk.white(
          `TS Code Snippet: ${normalized.tsCodeSnippet.substring(0, 50)}...`,
        ),
      );
      console.log(
        chalk.white(
          `Content (Markdown preview):${normalized.content.substring(0, 100)}...`,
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
