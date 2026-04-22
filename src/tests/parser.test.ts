import { describe, expect, it } from 'vitest';

import { parseLeetCodeURL } from '../utils/parser.js';

describe('parseLeetCodeURL', () => {
  // 正常案例
  it('parses leetcode.com problem URL', () => {
    const result = parseLeetCodeURL('https://leetcode.com/problems/two-sum/');

    expect(result).toEqual({
      platform: 'leetcode.com',
      problemSlug: 'two-sum',
    });
  });

  it('parses leetcode.cn problem URL', () => {
    const result = parseLeetCodeURL(
      'https://leetcode.cn/problems/add-two-numbers/',
    );

    expect(result).toEqual({
      platform: 'leetcode.cn',
      problemSlug: 'add-two-numbers',
    });
  });

  // 缺少 slug 的案例
  it('throws on URL without slug', () => {
    expect(() => parseLeetCodeURL('https://leetcode.com/problems/')).toThrow(
      'Error: URL does not contain a valid problem slug.',
    );
  });

  // 無效 URL 格式的案例
  it('throws on invalid URL format', () => {
    expect(() => parseLeetCodeURL('not-a-url')).toThrow(
      'Error: Invalid URL format.',
    );
  });

  // 非 LeetCode 網域的案例
  it('throws on non-LeetCode domain', () => {
    expect(() =>
      parseLeetCodeURL('https://example.com/problems/two-sum/'),
    ).toThrow('Error: URL does not belong to LeetCode.');
  });
});
