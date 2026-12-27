// 各分类对应的 antd 预设颜色
export const CATEGORY_COLORS = {
  技术: 'geekblue',
  生活: 'green',
  读书: 'purple',
  校园: 'cyan',
  旅行: 'orange',
  随笔: 'magenta',
};

// 头像默认配色
const AVATAR_COLORS = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#db2777', '#7c3aed', '#2563eb'];

// 按用户名稳定地取一个头像背景色
export function getAvatarColor(seed = '') {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

// 取昵称首字作为头像文字
export function getInitial(name = '') {
  const trimmed = String(name).trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : '?';
}

// 权限判断：作者本人或管理员可以编辑/删除文章
export function canManagePost(user, post) {
  if (!user || !post) return false;
  return user.role === 'admin' || user.username === post.author;
}
