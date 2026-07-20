import path from 'path';
import fs from 'fs-extra';
import chalk from 'chalk';
import { fileURLToPath } from 'url';
import { NormalizedProblem } from './leetcode.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 將 {{key}} 替換為對應的值
 * @param template - 模板字串
 * @param values - 要替換的值物件
 * @returns 替換後的字串
 */
function replaceTemplate(
  template: string,
  values: Record<string, string>,
): string {
  return template.replace(/{{\s*(\w+)\s*}}/g, (_, key: string) => {
    return values[key] ?? `{{${key}}}`;
  });
}

/**
 * 在指定目錄生成 LeetCode 題目的工作目錄 (README.md + solution.ts)
 * @param problem - 標準化的 LeetCode 題目資訊
 * @param outputDir - 輸出目錄路徑
 * @returns 生成的工作目錄路徑 (格式: outputDir/題號-題目名稱)
 */
export async function generateWorkspace(
  problem: NormalizedProblem,
  outputDir: string,
): Promise<string> {
  const folderName = `${problem.questionFrontendId}-${problem.titleSlug}`;
  const workspacePath = path.resolve(outputDir, folderName);

  // 檢查工作目錄是否已存在，若不存在則建立
  if (await fs.pathExists(workspacePath)) {
    throw new Error(
      `Error: Workspace directory already exists: ${workspacePath}. Please remove it or choose a different problem.`,
    );
  }

  // 建立工作目錄
  await fs.mkdir(workspacePath);
  console.log(chalk.green(`Created workspace directory: ${workspacePath}`));

  // 讀取 README 、 solution 模板
  const templatesDir = path.resolve(__dirname, '../templates');
  const readmeTemplate = await fs.readFile(
    path.join(templatesDir, 'README.md.template'),
    'utf-8',
  );
  const solutionTemplate = await fs.readFile(
    path.join(templatesDir, 'solution.ts.template'),
    'utf-8',
  );

  // 準備要替換模板的值
  const templateValues: Record<string, string> = {
    questionFrontendId: problem.questionFrontendId,
    title: problem.title,
    titleSlug: problem.titleSlug,
    content: problem.content,
    tsCodeSnippet: problem.tsCodeSnippet,
  };

  // 替代模板並寫入文件
  const readmeContent = replaceTemplate(readmeTemplate, templateValues);
  await fs.writeFile(path.join(workspacePath, 'README.md'), readmeContent);
  console.log(
    chalk.green(`Generated: ${path.join(workspacePath, 'README.md')}`),
  );

  const solutionContent = replaceTemplate(solutionTemplate, templateValues);
  await fs.writeFile(path.join(workspacePath, 'solution.ts'), solutionContent);
  console.log(
    chalk.green(`Generated: ${path.join(workspacePath, 'solution.ts')}`),
  );

  console.log(chalk.blue(`\nWorkspace ready at :${workspacePath}`));
  return workspacePath;
}
