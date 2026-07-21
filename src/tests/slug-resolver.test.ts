import { describe, expect, it } from 'vitest';

import { resolveSlug } from '../utils/slug-resolver.js';

describe('resolveSlug', () => {
  // URL 解析場景
  describe('when input is a LeetCode URL', () => {
    it('extracts problem slug from leetcode.com URL', () => {
      const result = resolveSlug('https://leetcode.com/problems/two-sum/');
      expect(result).toBe('two-sum');
    });

    it('extracts problem slug from leetcode.cn URL', () => {
      const result = resolveSlug(
        'https://leetcode.cn/problems/add-two-numbers/',
      );
      expect(result).toBe('add-two-numbers');
    });

    it('extracts slug from URL without trailing slash', () => {
      const result = resolveSlug(
        'https://leetcode.com/problems/three-sum',
      );
      expect(result).toBe('three-sum');
    });

    it('extracts slug from URL with description path', () => {
      const result = resolveSlug(
        'https://leetcode.com/problems/two-sum/description/',
      );
      expect(result).toBe('two-sum');
    });
  });

  // slug 輸入場景
  describe('when input is a slug string', () => {
    it('returns the slug as-is for valid format', () => {
      const result = resolveSlug('two-sum');
      expect(result).toBe('two-sum');
    });

    it('returns slug for multi-word hyphenated format', () => {
      const result = resolveSlug('median-of-two-sorted-arrays');
      expect(result).toBe('median-of-two-sorted-arrays');
    });

    it('returns slug for single-word format', () => {
      const result = resolveSlug('leetcode');
      expect(result).toBe('leetcode');
    });

    it('returns slug with numeric characters', () => {
      const result = resolveSlug('3sum');
      expect(result).toBe('3sum');
    });
  });

  // 無效輸入場景
  describe('when input is invalid', () => {
    it('throws error for string with special characters', () => {
      expect(() => resolveSlug('not/a/valid!slug')).toThrow(
        'is not a valid LeetCode problem slug',
      );
    });

    it('throws error for string with spaces', () => {
      expect(() => resolveSlug('hello world')).toThrow(
        'is not a valid LeetCode problem slug',
      );
    });

    it('throws error for string with uppercase letters', () => {
      expect(() => resolveSlug('Two-Sum')).toThrow(
        'is not a valid LeetCode problem slug',
      );
    });

    it('throws error for non-LeetCode domain URL', () => {
      expect(() =>
        resolveSlug('https://example.com/problems/two-sum/'),
      ).toThrow('is not a valid LeetCode problem slug');
    });

    it('throws error for empty string', () => {
      expect(() => resolveSlug('')).toThrow(
        'is not a valid LeetCode problem slug',
      );
    });
  });
});
