import dayjs from 'dayjs';

// 去掉富文本中的 HTML 标签，得到纯文本
export function stripHtml(html = '') {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

// 按指定格式格式化日期字符串
export function formatDate(dateStr, pattern = 'YYYY-MM-DD') {
  if (!dateStr) return '';
  const d = dayjs(dateStr);
  return d.isValid() ? d.format(pattern) : dateStr;
}

// 估算阅读时长（按每分钟约 300 字）
export function getReadingTime(content = '') {
  const len = stripHtml(content).length;
  return Math.max(1, Math.round(len / 300));
}

// 截取摘要
export function makeSummary(content = '', max = 120) {
  const text = stripHtml(content);
  return text.length > max ? `${text.slice(0, max)}…` : text;
}
