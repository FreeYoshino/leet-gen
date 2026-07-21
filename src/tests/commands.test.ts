import { describe, expect, it, vi, beforeEach } from 'vitest';

import { genCommand } from '../commands/gen.js';
import { getCommand } from '../commands/get.js';

// Mock chalk
vi.mock('chalk', () => ({
  default: {
    green: (s: string) => s,
    blue: (s: string) => s,
    yellow: (s: string) => s,
    white: (s: string) => s,
    gray: (s: string) => s,
    red: (s: string) => s,
  },
}));

// Mock API
const mockFetchQuestionDetail = vi.fn();
vi.mock('../core/api.js', () => ({
  fetchQuestionDetail: (...args: unknown[]) =>
    mockFetchQuestionDetail(...args),
}));

// Mock generator
const mockGenerateWorkspace = vi.fn();
vi.mock('../core/generator.js', () => ({
  generateWorkspace: (...args: unknown[]) =>
    mockGenerateWorkspace(...args),
}));

// 標準的 mock API 回應
const mockApiResponse = {
  question: {
    questionFrontendId: '1',
    title: 'Two Sum',
    titleSlug: 'two-sum',
    content: '<p>Given an array of integers <code>nums</code>...</p>',
    codeSnippets: [
      { code: '// TS code', lang: 'TypeScript', langSlug: 'typescript' },
      { code: '// Python code', lang: 'Python', langSlug: 'python' },
    ],
  },
};

beforeEach(() => {
  vi.clearAllMocks();
  mockFetchQuestionDetail.mockResolvedValue(mockApiResponse);
  mockGenerateWorkspace.mockResolvedValue('/fake/path/1-two-sum');
});

describe('genCommand', () => {
  describe('input resolution', () => {
    it('extracts slug from URL and calls API with the correct slug', async () => {
      await genCommand('https://leetcode.com/problems/two-sum/', {});

      expect(mockFetchQuestionDetail).toHaveBeenCalledWith('two-sum');
    });

    it('uses slug directly when input is not a URL', async () => {
      await genCommand('two-sum', {});

      expect(mockFetchQuestionDetail).toHaveBeenCalledWith('two-sum');
    });

  });

  describe('workspace generation', () => {
    it('calls generateWorkspace with normalized data', async () => {
      await genCommand('two-sum', {});

      expect(mockGenerateWorkspace).toHaveBeenCalledTimes(1);
      const callArgs = mockGenerateWorkspace.mock.calls[0];
      // 第一個參數應包含正規化後的資料
      expect(callArgs[0]).toMatchObject({
        questionFrontendId: '1',
        title: 'Two Sum',
        titleSlug: 'two-sum',
      });
    });

    it('passes custom output directory when -o is provided', async () => {
      await genCommand('two-sum', { output: '/custom/output' });

      expect(mockGenerateWorkspace).toHaveBeenCalledWith(
        expect.any(Object),
        '/custom/output',
      );
    });

    it('uses process.cwd() as default output directory', async () => {
      await genCommand('two-sum', {});

      expect(mockGenerateWorkspace).toHaveBeenCalledWith(
        expect.any(Object),
        process.cwd(),
      );
    });

  });

  describe('error handling', () => {
    it('propagates errors from resolveSlug (invalid input)', async () => {
      await expect(genCommand('not/a/valid!slug', {})).rejects.toThrow(
        'is not a valid LeetCode problem slug',
      );
    });

    it('propagates errors from API layer', async () => {
      mockFetchQuestionDetail.mockRejectedValueOnce(
        new Error('Network Error'),
      );

      await expect(genCommand('two-sum', {})).rejects.toThrow(
        'Network Error',
      );
    });

    it('propagates errors from generateWorkspace', async () => {
      mockGenerateWorkspace.mockRejectedValueOnce(
        new Error('Workspace directory already exists'),
      );

      await expect(genCommand('two-sum', {})).rejects.toThrow(
        'Workspace directory already exists',
      );
    });
  });
});

describe('getCommand', () => {
  describe('input resolution', () => {
    it('extracts slug from URL and calls API with the correct slug', async () => {
      await getCommand('https://leetcode.com/problems/two-sum/');

      expect(mockFetchQuestionDetail).toHaveBeenCalledWith('two-sum');
    });

    it('uses slug directly when input is not a URL', async () => {
      await getCommand('two-sum');

      expect(mockFetchQuestionDetail).toHaveBeenCalledWith('two-sum');
    });
  });

  describe('output behavior', () => {
    it('does NOT call generateWorkspace (read-only)', async () => {
      await getCommand('two-sum');

      expect(mockGenerateWorkspace).not.toHaveBeenCalled();
    });

    it('prints the question title to console', async () => {
      const consoleSpy = vi
        .spyOn(console, 'log')
        .mockImplementation(() => {});

      await getCommand('two-sum');

      const calls = consoleSpy.mock.calls.flat();
      expect(calls.some((c) => String(c).includes('1. Two Sum'))).toBe(
        true,
      );

      consoleSpy.mockRestore();
    });

    it('prints the TypeScript code snippet', async () => {
      const consoleSpy = vi
        .spyOn(console, 'log')
        .mockImplementation(() => {});

      await getCommand('two-sum');

      const calls = consoleSpy.mock.calls.flat();
      expect(calls.some((c) => String(c).includes('// TS code'))).toBe(
        true,
      );

      consoleSpy.mockRestore();
    });
  });

  describe('error handling', () => {
    it('propagates errors from resolveSlug (invalid input)', async () => {
      await expect(
        getCommand('not/a/valid!slug'),
      ).rejects.toThrow('is not a valid LeetCode problem slug');
    });

    it('propagates errors from API layer', async () => {
      mockFetchQuestionDetail.mockRejectedValueOnce(
        new Error('Network Error'),
      );

      await expect(getCommand('two-sum')).rejects.toThrow('Network Error');
    });
  });
});
