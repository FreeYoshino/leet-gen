import chalk from 'chalk';
import { resolveSlug } from '../utils/slug-resolver.js';
import { fetchQuestionDetail } from '../core/api.js';
import { normalizeResponse } from '../utils/normalizer.js';
import { generateWorkspace } from '../core/generator.js';

/**
 * 選項介面，用於指定生成工作區的輸出目錄
 */
export interface GenOptions {
  output?: string;
}

/**
 * 生成工作區命令的實現函數
 * @param input - 用戶輸入的URL或題目slug
 * @param options - 命令選項，包括輸出目錄
 * @returns {Promise<void>} - 返回一個Promise，表示命令執行的完成
 */
export async function genCommand(
  input: string,
  options: GenOptions,
): Promise<void> {
  const outputDir = options.output || process.cwd();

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

  const workspacePath = await generateWorkspace(normalized, outputDir);

  console.log(
    chalk.green(`\n ${normalized.questionFrontendId}. ${normalized.title}`),
  );
  console.log(chalk.blue(`  ${workspacePath}`));
  console.log(chalk.gray(`  README.md   solution.ts`));
}
