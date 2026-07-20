import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import path from 'path';
import fs from 'fs-extra';
import os from 'os';
import { generateWorkspace } from '../core/generator.js';
import type { NormalizedProblem } from '../core/leetcode.js';

// Mock chalk 來去攔截輸出，避免測試時在控制台打印彩色訊息
vi.mock('chalk', () => ({
  default: {
    green: (s: string) => s,
    blue: (s: string) => s,
  },
}));

// Mock 一個標準化的 LeetCode 題目物件
const mockProblem: NormalizedProblem = {
  questionFrontendId: '1',
  title: 'Two Sum',
  titleSlug: 'two-sum',
  content: 'Given an array of integers `nums`',
  tsCodeSnippet:
    'function twoSum(nums: number[], target: number): number[] {\n  \n};',
};

let tempDir: string;

describe('generateWorkspace', () => {
  beforeEach(async () => {
    // 建立一個臨時目錄來存放生成的工作目錄，避免污染真實檔案系統
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'leet-gen-test-'));
  });

  afterEach(async () => {
    if (tempDir) {
      await fs.remove(tempDir);
    }
  });

  describe('normal generation', () => {
    it('creates a workspace directory named "questionFrontendId-titleSlug"', async () => {
      const result = await generateWorkspace(mockProblem, tempDir);

      const expectedPath = path.resolve(tempDir, '1-two-sum');
      expect(result).toBe(expectedPath);
      expect(await fs.pathExists(expectedPath)).toBe(true);
    });

    it('generates README.md with the replaced content', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const readmePath = path.join(workspacePath, 'README.md');
      expect(await fs.pathExists(readmePath)).toBe(true);

      const content = await fs.readFile(readmePath, 'utf-8');
      expect(content).toContain(mockProblem.content);
    });

    it('generates solution.ts with the replaced content', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const solutionPath = path.join(workspacePath, 'solution.ts');
      expect(await fs.pathExists(solutionPath)).toBe(true);

      const content = await fs.readFile(solutionPath, 'utf-8');
      expect(content).toContain(mockProblem.tsCodeSnippet);
    });

    it('produces exactly two files in the workspace', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const files = await fs.readdir(workspacePath);
      expect(files).toHaveLength(2);
    });
  });

  describe('README content', () => {
    it('contains the correct title heading format', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'README.md'),
        'utf-8',
      );
      expect(content).toContain('# [1.Two Sum]');
    });

    it('contains the correct LeetCode problem URL', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'README.md'),
        'utf-8',
      );
      expect(content).toContain(
        '(https://leetcode.com/problems/two-sum/description/)',
      );
    });

    it('has no leftover template placeholders', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'README.md'),
        'utf-8',
      );
      expect(content).not.toMatch(/\{\{/);
    });
  });

  describe('solution.ts content', () => {
    it('contains the question frontend ID and title', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'solution.ts'),
        'utf-8',
      );
      expect(content).toContain('題號：1');
      expect(content).toContain('題目：Two Sum');
    });

    it('contains the LeetCode problem URL', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'solution.ts'),
        'utf-8',
      );
      expect(content).toContain(
        '連結：https://leetcode.com/problems/two-sum/description/',
      );
    });

    it('contains the TypeScript code snippet', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'solution.ts'),
        'utf-8',
      );
      expect(content).toContain(mockProblem.tsCodeSnippet);
    });

    it('has no leftover template placeholders', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);

      const content = await fs.readFile(
        path.join(workspacePath, 'solution.ts'),
        'utf-8',
      );
      expect(content).not.toMatch(/\{\{/);
    });
  });

  describe('when workspace directory already exists', () => {
    it('throws an error with "Workspace directory already exists"', async () => {
      // 呼叫一次 generateWorkspace 來建立目錄 後再呼叫一次以觸發錯誤
      await generateWorkspace(mockProblem, tempDir);

      await expect(generateWorkspace(mockProblem, tempDir)).rejects.toThrow(
        'Workspace directory already exists',
      );
    });

    it('includes the conflicting path in the error message', async () => {
      await generateWorkspace(mockProblem, tempDir);
      const expectedPath = path.resolve(tempDir, '1-two-sum');

      await expect(generateWorkspace(mockProblem, tempDir)).rejects.toThrow(
        expectedPath,
      );
    });

    it('does not modify the existing directory', async () => {
      const workspacePath = await generateWorkspace(mockProblem, tempDir);
      const originalMtime = (await fs.stat(workspacePath)).mtimeMs;

      // Small pause so mtime can be distinguished
      await new Promise((r) => setTimeout(r, 100));

      try {
        await generateWorkspace(mockProblem, tempDir);
      } catch {
        // expected
      }

      const currentMtime = (await fs.stat(workspacePath)).mtimeMs;
      expect(currentMtime).toBe(originalMtime);
    });
  });
});
