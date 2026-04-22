// 定義 GrapthQL 回傳的資料結構

/**
 * LeetCode 提供的各語言程式碼模板
 */
export interface CodeSnippet {
  code: string; // 預設的程式碼模板
  lang: string; // 程式語言
  langSlug: string; // 程式語言的 slug，
}

/**
 * 題目的詳細資訊
 */
export interface LeetCodeQuestion {
  title: string; // 題目標題
  titleSlug: string; // 題目標題的 slug
  questionFrontendId: string; // 題目 ID
  content: string; // 題目內容
  codeSnippets: CodeSnippet[]; // 各語言的程式碼模板
}

/**
 * GraphQL API 最外層回傳的資料結構
 */
export interface LeetCodeGraphQLResponse{
  data: {
    question: LeetCodeQuestion | null; // 題目詳細資訊
  };

  errors?: Array<{
    message: string; // 錯誤訊息
  }>;
}
