import axios from 'axios';
import client from './client.js';
import { GET_QUESTION_DETAIL_QUERY } from './queries.js';
import { LeetCodeGraphQLResponse } from './leetcode.js';

export async function fetchQuestionDetail(titleSlug: string) {
  try {
    const response = await client.post<LeetCodeGraphQLResponse>('', {
      query: GET_QUESTION_DETAIL_QUERY,
      variables: { titleSlug },
    });

    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Axios error:', error.message);
    } else {
      console.error('Unexpected error:', error);
    }

    throw error;
  }
}
