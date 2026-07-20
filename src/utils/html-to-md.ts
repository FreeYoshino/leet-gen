import TurndownService from 'turndown';

export interface HtmlToMarkdownOptions {
  title?: {
    text: string;
    url: string;
  };
}

// 這裡用 Turndown 當作 HTML 轉 Markdown 的核心引擎，並統一輸出風格。
const turndownService = new TurndownService({
  codeBlockStyle: 'fenced',
  headingStyle: 'atx',
  bulletListMarker: '-',
});

// 把行內內容壓成單行 Markdown，避免表格欄位被換行打斷。
function normalizeInlineMarkdown(content: string): string {
  return content
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
}

function renderTableCell(cell: Element): string {
  // 表格儲存格先轉成一般 Markdown，再把換行與多餘空白壓平，避免破壞表格格式。
  return normalizeInlineMarkdown(turndownService.turndown(cell.innerHTML));
}

function normalizeExampleBlock(content: string): string {
  return content
    .replace(/\u00a0/g, ' ') // 把 HTML 的 &nbsp; 換成一般空白
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(
      (line, index, lines) =>
        line.length > 0 || (index > 0 && lines[index - 1].length > 0),
    )
    .join('\n')
    .trim();
}

// LeetCode 的程式碼區塊通常包在 <pre><code class="language-xxx">...</code></pre>。
turndownService.addRule('leetcodeCodeBlock', {
  filter(node) {
    return node.nodeName === 'PRE' && node.firstChild?.nodeName === 'CODE';
  },
  replacement(content, node) {
    const codeElement = node.firstChild as HTMLElement | null;
    const languageClass = codeElement?.getAttribute('class') ?? '';
    const languageMatch = languageClass.match(/language-([\w-]+)/i);
    const language = languageMatch?.[1] ?? '';
    const codeContent = codeElement?.textContent ?? content;

    return (
      '\n\n```' + language + '\n' + codeContent.replace(/\n$/, '') + '\n```\n\n'
    );
  },
});

// 題目裡的 Example 區塊通常是 <pre>...</pre>，這裡把它轉成純文字 code fence。
turndownService.addRule('leetcodeExampleBlock', {
  filter(node) {
    return node.nodeName === 'PRE' && node.firstChild?.nodeName !== 'CODE';
  },
  replacement(content, node) {
    const exampleContent = normalizeExampleBlock(node.textContent ?? content);

    return '\n\n```\n' + exampleContent + '\n```\n\n';
  },
});

turndownService.addRule('leetcodeTable', {
  filter(node) {
    return node.nodeName === 'TABLE';
  },
  replacement(_content, node) {
    // LeetCode 題目常會用表格放範例或約束條件，這裡手動組成 GFM 表格。
    const rows = Array.from(node.querySelectorAll('tr'));

    if (rows.length === 0) {
      return '';
    }

    const headerRow =
      rows.find((row) => row.querySelector('th')) ?? rows[0] ?? null;

    if (headerRow === null) {
      return '';
    }

    const headerCells = Array.from(headerRow.querySelectorAll('th, td'));
    const bodyRows = rows.filter((row) => row !== headerRow);
    const columnCount = Math.max(
      headerCells.length,
      ...bodyRows.map((row) => row.querySelectorAll('th, td').length),
    );

    const buildRow = (cells: Element[]) => {
      const values = cells.map(renderTableCell);

      // 欄位數不足時補空字串，確保每列都有一致欄數。
      while (values.length < columnCount) {
        values.push('');
      }

      return `| ${values.join(' | ')} |`;
    };

    const separator = `| ${Array.from({ length: columnCount }, () => '---').join(' | ')} |`;
    const tableLines = [buildRow(headerCells), separator];

    for (const row of bodyRows) {
      tableLines.push(buildRow(Array.from(row.querySelectorAll('th, td'))));
    }

    return `\n\n${tableLines.join('\n')}\n\n`;
  },
});

/**
 * 將 HTML 轉換為 Markdown 格式
 * @param html - 要轉換的 HTML 字串
 * @returns 轉換後的 Markdown 字串
 */
export function htmlToMarkdown(
  html: string,
  options: HtmlToMarkdownOptions = {},
): string {
  // 先交給 Turndown 轉換，再做少量輸出正規化，避免清單與段落間距過大。
  const markdown = turndownService
    .turndown(html)
    .replace(/^(-)\s{3,}/gm, '$1 ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (options.title) {
    return `# [${options.title.text}](${options.title.url})\n\n${markdown}`;
  }

  return markdown;
}
