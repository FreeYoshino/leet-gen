import { describe, expect, it } from 'vitest';

import { htmlToMarkdown } from '../utils/html-to-md.js';

describe('htmlToMarkdown', () => {
  it('converts LeetCode-style HTML into markdown', () => {
    const html = `
      <div>
        <h2>Example 1</h2>
        <p>Given an array of integers <strong>nums</strong>.</p>
        <p>
          Visit <a href="https://example.com">the docs</a> or see
          <img alt="diagram" src="https://example.com/diagram.png" />.
        </p>
        <blockquote>
          <p>Use the sample input.</p>
        </blockquote>
        <ul>
          <li>Return the answer.</li>
          <li>Use <code>O(n)</code> time.</li>
        </ul>
        <pre><code class="language-python">def two_sum(nums, target):\n    return []\n</code></pre>
      </div>
    `;

    expect(htmlToMarkdown(html)).toBe(
      '## Example 1\n\nGiven an array of integers **nums**.\n\nVisit [the docs](https://example.com) or see ![diagram](https://example.com/diagram.png).\n\n> Use the sample input.\n\n- Return the answer.\n- Use `O(n)` time.\n\n```python\ndef two_sum(nums, target):\n    return []\n```',
    );
  });

  it('renders markdown tables for LeetCode examples and constraints', () => {
    const html = `
      <table>
        <thead>
          <tr>
            <th>Index</th>
            <th>Value</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0</td>
            <td><code>nums[0]</code></td>
            <td>a | b</td>
          </tr>
          <tr>
            <td>1</td>
            <td><strong>target</strong></td>
            <td>sum</td>
          </tr>
        </tbody>
      </table>
    `;

    expect(htmlToMarkdown(html)).toBe(
      '| Index | Value | Note |\n| --- | --- | --- |\n| 0 | `nums[0]` | a \\| b |\n| 1 | **target** | sum |',
    );
  });

  it('renders LeetCode example blocks as fenced code with plain labels', () => {
    const html = `
      <div>
        <p><strong>Example 1:</strong></p>
        <pre>
<strong>Input:</strong> nums = [2,3,2]
<strong>Output:</strong> 3
<strong>Explanation:</strong> You cannot rob house 1 (money = 2) and then rob house 3 (money = 2), because they are adjacent houses.
        </pre>
      </div>
    `;

    expect(htmlToMarkdown(html)).toBe(
      '**Example 1:**\n\n```\nInput: nums = [2,3,2]\nOutput: 3\nExplanation: You cannot rob house 1 (money = 2) and then rob house 3 (money = 2), because they are adjacent houses.\n```',
    );
  });
});
