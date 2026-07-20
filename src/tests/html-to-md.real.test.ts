/**
 * 使用方式：
 * 1. 設定環境變數 RUN_REAL_LEETCODE_TEST=1，才會啟用這個測試。
 * 2. 可選設定 LEETCODE_TITLE_SLUG=two-sum，改成你想測的 LeetCode 題目 slug。
 * 3. 執行：npm test -- --run src/tests/html-to-md.real.test.ts
 * 4. 測試會把轉換後的 Markdown 直接印到 terminal，方便你檢查結果。
 */
import { describe, expect, it } from 'vitest';

import { fetchQuestionDetail } from '../core/api.js';
import { htmlToMarkdown } from '../utils/html-to-md.js';

const runRealLeetCodeTest = process.env.RUN_REAL_LEETCODE_TEST === '1';

describe.runIf(runRealLeetCodeTest)(
  'htmlToMarkdown real LeetCode content',
  () => {
    it('fetches a real problem and prints the converted markdown', async () => {
      const titleSlug = process.env.LEETCODE_TITLE_SLUG ?? 'two-sum';
      const questionData = await fetchQuestionDetail(titleSlug);

      expect(questionData?.question?.content).toBeTruthy();

      const question = questionData!.question!;
      const markdown = htmlToMarkdown(question.content, {
        title: {
          text: `${question.questionFrontendId}. ${question.title}`,
          url: `https://leetcode.com/problems/${question.titleSlug}/description/`,
        },
      });

      console.log('\n===== Converted Markdown =====\n');
      console.log(markdown);
      console.log('\n===== End Converted Markdown =====\n');

      expect(markdown.length).toBeGreaterThan(0);
    }, 30_000);
  },
);
