import chalk from 'chalk';
import { resolveSlug } from '../utils/slug-resolver.js';
import { fetchQuestionDetail } from '../core/api.js';
import { normalizeResponse } from '../utils/normalizer.js';

/**
 * 查詢LeetCode題目資訊指令的實現函數
 * @param input - 用戶輸入的URL或題目slug
 * @returns {Promise<void>} - 返回一個Promise，表示命令執行的完成
 */
export async function getCommand(input: string): Promise<void> {
  const slug = resolveSlug(input);
  const isURL = input.startsWith('http');
  console.log(
    isURL
      ? chalk.gray(`Parsed URL to slug: ${slug}`)
      : chalk.gray(`Using provided slug: ${slug}`),
  );

  console.log(chalk.yellow(`Fetching question details for slug: ${slug}`));
  const rawData = await fetchQuestionDetail(slug);
  const normalized = normalizeResponse(rawData);

  console.log(
    chalk.white(`\n ${normalized.questionFrontendId}. ${normalized.title}`),
  );
  console.log(
    chalk.gray(
      `   https://leetcode.com/problems/${normalized.titleSlug}/description/`,
    ),
  );
  console.log(chalk.white(`\n--- Code Snippet (TypeScript) ---`));
  console.log(normalized.tsCodeSnippet);
  console.log(chalk.white(`\n--- Description Preview ---`));
  console.log(normalized.content.substring(0, 300) + '...');
}
