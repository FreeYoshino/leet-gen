import { parseLeetCodeURL } from './parser.js';

/**
 * 智能解析輸入: 如果是URL 則提取題目slug, 否則使用正則表達式驗證是否為有效的題目slug
 * @param input - 用戶輸入的URL或題目slug
 * @return {strring} - 返回題目slug
 * @throws {Error} - 如果輸入既不是有效的URL也不是有效的題目slug，則拋出錯誤
 */
export function resolveSlug(input: string): string {
  try {
    // 嘗試解析輸入為URL
    return parseLeetCodeURL(input).problemSlug;
  } catch {
    // 檢查輸入是否符合題目slug的格式 (僅包含小寫字母、數字和連字符)
    const slugPattern: RegExp = /^[a-z0-9-]+$/;
    if (slugPattern.test(input)) {
      return input;
    }

    throw new Error(
      `Error: Invalid input. ${input} is not a valid LeetCode problem slug.`,
    );
  }
}
