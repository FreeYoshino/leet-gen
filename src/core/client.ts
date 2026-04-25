import axios from 'axios';

const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';

const client = axios.create({
  baseURL: LEETCODE_GRAPHQL_URL,
  headers: {
    'Content-Type': 'application/json',
    Referer: 'https://leetcode.com/',
  },
});

export default client;
