type Platform = 'leetcode.com' | 'leetcode.cn';
export interface ParsedLeetCodeURL {
  /** 平台來源 */
  platform: Platform;
  /** 題目唯一的識別碼 */
  problemSlug: string;
}

export function parseLeetCodeURL(url: string): ParsedLeetCodeURL {
  try {
    const parsedURL = new URL(url);

    // 檢查是否為 LeetCode 的 URL
    const hostname = parsedURL.hostname.toLocaleLowerCase();
    if (
      !hostname.includes('leetcode.com') &&
      !hostname.includes('leetcode.cn')
    ) {
      throw new Error('Error: URL does not belong to LeetCode.');
    }

    const platform: Platform = hostname.includes('leetcode.com')
      ? 'leetcode.com'
      : 'leetcode.cn';

    // 解析路徑 (例如: /problems/two-sum/)
    // .filter(Boolean) 用於移除空字符串
    const pathParts = parsedURL.pathname.split('/').filter(Boolean);

    // 找到 "problems" 的索引
    const problemsIndex = pathParts.indexOf('problems');
    if (problemsIndex === -1 || problemsIndex === pathParts.length - 1) {
      throw new Error('Error: URL does not contain a valid problem slug.');
    }

    const problemSlug = pathParts[problemsIndex + 1];

    // 返回解析結果
    return {
      platform,
      problemSlug,
    };
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Error: Invalid URL format.");
    }

    throw error;
  }
}
