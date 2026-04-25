/**
 * 取的leetcode題目詳細資訊對應的graphql query
 */
export const GET_QUESTION_DETAIL_QUERY = `
  query questionData($titleSlug: String!) {
    question(titleSlug: $titleSlug) {
      title
      titleSlug
      questionFrontendId
      content
      codeSnippets {
        code
        lang
        langSlug
      }
    }
  }
`;
