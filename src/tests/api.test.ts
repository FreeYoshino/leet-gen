import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import axios from 'axios';
import client from '../core/client.js';
import { GET_QUESTION_DETAIL_QUERY } from '../core/queries.js';
import { fetchQuestionDetail } from '../core/api.js';

// 1. 模擬 client.js 模組
vi.mock('../core/client.js', () => ({
  default: {
    post: vi.fn(),
  },
}));

describe('fetchQuestionDetail', () => {
  const mockTitleSlug = 'two-sum';

  // 每次測試後清除 Mock 紀錄，避免互相干擾
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 測試情境一：成功取得資料
  it('應該成功取得並回傳 question detail 資料', async () => {
    // 準備假資料 (符合 response.data.data 的結構)
    const mockResponse = {
      data: {
        data: {
          question: { questionId: '1', title: 'Two Sum' },
        },
      },
    };

    // 設定 client.post 成功時回傳假資料
    vi.mocked(client.post).mockResolvedValueOnce(mockResponse);

    const result = await fetchQuestionDetail(mockTitleSlug);

    // 驗證 API 呼叫的參數是否正確
    expect(client.post).toHaveBeenCalledWith('', {
      query: GET_QUESTION_DETAIL_QUERY,
      variables: { titleSlug: mockTitleSlug },
    });

    // 驗證回傳的資料格式是否為 response.data.data
    expect(result).toEqual(mockResponse.data.data);
  });

  // 測試情境二：發生 Axios 錯誤
  it('發生 Axios 錯誤時，應該記錄 axios 錯誤並重新拋出 (throw)', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const axiosError = new Error('Network Error');

    // 強制讓 axios.isAxiosError 判斷為 true
    vi.spyOn(axios, 'isAxiosError').mockReturnValueOnce(true);

    // 設定 client.post 失敗並拋出錯誤
    vi.mocked(client.post).mockRejectedValueOnce(axiosError);

    // 驗證是否拋出錯誤
    await expect(fetchQuestionDetail(mockTitleSlug)).rejects.toThrow(
      'Network Error',
    );

    // 驗證 console.error 的行為
    expect(consoleSpy).toHaveBeenCalledWith('Axios error:', 'Network Error');
  });

  // 測試情境三：發生其他未預期錯誤
  it('發生未預期錯誤時，應該記錄 unexpected error 並重新拋出', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const unexpectedError = new Error('Something went completely wrong');

    // 強制讓 axios.isAxiosError 判斷為 false
    vi.spyOn(axios, 'isAxiosError').mockReturnValueOnce(false);

    vi.mocked(client.post).mockRejectedValueOnce(unexpectedError);

    await expect(fetchQuestionDetail(mockTitleSlug)).rejects.toThrow(
      'Something went completely wrong',
    );

    expect(consoleSpy).toHaveBeenCalledWith(
      'Unexpected error:',
      unexpectedError,
    );
  });
});
