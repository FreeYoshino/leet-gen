import { describe, expect, it } from 'vitest';
import { normalizeResponse } from '../utils/normalizer.js';
import {
  LeetCodeGraphQLResponse,
  NormalizedProblem,
} from '../core/leetcode.js';

describe('normalizeResponse', () => {
  // 生成一個模擬的 LeetCodeGraphQLResponse['data'] 物件
  function createMockResponse(
    overrides: Partial<LeetCodeGraphQLResponse['data']> = {},
  ): LeetCodeGraphQLResponse['data'] {
    return {
      question: {
        title: 'Two Sum',
        titleSlug: 'two-sum',
        questionFrontendId: '1',
        content: '<p>Given an array <code>nums</code>...</p>',
        codeSnippets: [
          { code: '// TS code', lang: 'TypeScript', langSlug: 'typescript' },
          { code: '// Python code', lang: 'Python', langSlug: 'python' },
        ],
        ...overrides?.question,
      },
    };
  }

  it('should extract TypeScript snippet', () => {
    const result = normalizeResponse(createMockResponse());
    expect(result.tsCodeSnippet).toBe('// TS code');
  });

  it('should convert HTML content to Markdown', () => {
    const result = normalizeResponse(createMockResponse());
    expect(result.content).toContain('`nums`'); // <code>  -> ``
  });

  it('should throw error when question is null', () => {
    expect(() => {
      normalizeResponse({ question: null } as any);
    }).toThrow('API response is null or undefined');
  });

  it('should throw when TypeScript snippet is missing', () => {
    const response = createMockResponse();
    response.question!.codeSnippets = [
      { code: '...', lang: 'Python', langSlug: 'python' },
    ];
    expect(() => normalizeResponse(response)).toThrow(
      `does not have a TypeScript code snippet`,
    );
  });

  it('should decode HTML entities', () => {
    const response = createMockResponse();
    response.question!.content = '<p>x &lt; y &amp;&amp; z &gt; w</p>';
    const result = normalizeResponse(response);
    expect(result.content).toContain('x < y && z > w');
  });
});
