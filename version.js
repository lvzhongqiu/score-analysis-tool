const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 统一时区处理函数，确保在所有环境中显示相同的北京时间(UTC+8)
const getTime = (time, needSeconds = false) => {
  if (!time) return '-';
  const localTime = time.getTime();
  const localOffset = time.getTimezoneOffset() * 60000;
  const utc = localTime + localOffset;
  const beijingOffset = 8 * 60 * 60000; // UTC+8
  const beijingTime = new Date(utc + beijingOffset);
  return `${beijingTime.getFullYear()}-${
    +beijingTime.getMonth() + 1
  }-${beijingTime.getDate()} ${String(beijingTime.getHours()).padStart(2, '0')}:${String(
    beijingTime.getMinutes(),
  ).padStart(2, '0')}${needSeconds ? `:${String(beijingTime.getSeconds()).padStart(2, '0')}` : ''}`;
};

// 获取git信息的相关命令
const COMMITHASH_COMMAND = 'rev-parse HEAD';
const BRANCH_COMMAND = 'rev-parse --abbrev-ref HEAD';
const NEW_COMMIT_MESSAGE = 'log -1 --pretty=%B';
const COMMIT_TIME = 'show -s --format=%cd --date=iso-strict'; // 使用ISO严格格式获取提交时间，包含时区信息

// 检查是否存在.git目录
const isGitRepo = () => {
  try {
    return fs.existsSync(path.join(process.cwd(), '.git'));
  } catch (e) {
    return false;
  }
};

try {
  const packingTime = getTime(new Date(), false);
  let commitId;
  let branch;
  let commitMessage;
  let commitTime;

  if (isGitRepo()) {
    try {
      // 先尝试使用标准命令获取分支名
      branch = execSync(`git ${BRANCH_COMMAND}`).toString().trim();
      // 如果返回的是'HEAD'（通常在CI/CD环境的detached HEAD状态），尝试其他方式获取分支名
      if (branch === 'HEAD') {
        try {
          // 尝试通过HEAD引用查找分支
          branch = execSync(
            'git branch -r --contains HEAD | grep -v HEAD | head -n 1 | sed "s|^origin/||"',
          )
            .toString()
            .trim();
          // 如果仍然没有获取到有效分支名，使用HEAD
          if (!branch) branch = 'HEAD';
        } catch (e) {
          console.warn('获取分支名失败，使用默认值HEAD:', e.message);
          branch = 'HEAD';
        }
      }
      commitId = execSync(`git ${COMMITHASH_COMMAND}`).toString().trim();
      commitMessage = execSync(`git ${NEW_COMMIT_MESSAGE}`).toString().trim();
      // 使用ISO格式解析提交时间，确保正确处理时区
      commitTime = getTime(new Date(execSync(`git ${COMMIT_TIME}`).toString().trim()), true);
    } catch (gitError) {
      console.warn('获取Git信息失败，使用默认值:', gitError.message);
      branch = '-';
      commitId = '-';
      commitMessage = '-';
      commitTime = '-';
    }
  } else {
    console.warn('当前目录不是Git仓库，使用默认值');
    branch = '-';
    commitId = '-';
    commitMessage = '-';
    commitTime = '-';
  }

  const versionStr = `
      Branch: ${branch}

      CommitId: ${commitId}

      CommitMessage: ${commitMessage}

      CommitTime: ${commitTime} 

      PackingTime: ${packingTime}`;

  const buildPath = 'dist'; // 构建输出目录,根据项目调整
  // 写入版本信息文件
  // 添加UTF-8 BOM (\uFEFF) 以确保浏览器正确识别编码
  const versionStrWithBOM = `\uFEFF${versionStr}`;

  fs.writeFileSync(path.join(process.cwd(), buildPath, 'version.txt'), versionStrWithBOM, 'utf8');
  console.log(`版本信息已写入${buildPath}/version.txt`);
} catch (e) {
  console.error('生成版本信息失败:', e.message);
}
