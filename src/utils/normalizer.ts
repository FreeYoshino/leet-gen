import chalk from 'chalk';
import {
  LeetCodeGraphQLResponse,
  NormalizedProblem,
} from '../core/leetcode.js';
import { htmlToMarkdown } from './html-to-md.js';

/**
 * 將LeetCode GraphQL 的原始資料轉換為標準化的資料格式
 * @param rawResponse - fetchQuestionDetail()的返回值
 * @returns 標準化的資料格式
 * @throws Error - 如果 rawResponse 為 null 或 undefined，則拋出錯誤
 */
export function normalizeResponse(
  rowRespons: LeetCodeGraphQLResponse['data'],
): NormalizedProblem {
  // 檢查 rowRespons 是否為 null 或 undefined
  const question = rowRespons?.question;
  if (!rowRespons || !question) {
    throw new Error(
      chalk.red(
        'Error: LeetCode API response is null or undefined. Please check the URL or the network connection.',
      ),
    );
  }

  // 提取 提供的TypeScript程式碼模板
  const tsSnippet = question.codeSnippets.find(
    (snippet) => snippet.langSlug === 'typescript',
  );

  if (!tsSnippet) {
    throw new Error(
      chalk.red(
        `Error: This question "${question.title}" does not have a TypeScript code snippet.` +
          `Avaliable languages: ${question.codeSnippets.map((snippet) => snippet.langSlug).join(', ')}`,
      ),
    );
  }

  // 將 HTML 內容轉換為 Markdown 格式
  const markdownContent = htmlToMarkdown(question.content);

  // 返回標準化的資料格式
  return {
    questionFrontendId: question.questionFrontendId,
    title: question.title,
    titleSlug: question.titleSlug,
    content: markdownContent,
    tsCodeSnippet: tsSnippet.code,
  };
}
