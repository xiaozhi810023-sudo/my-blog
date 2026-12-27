import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultAboutInfoTemplate, mockUsers } from '../api/mockData';

const AuthContext = createContext(null);

const USERS_KEY = 'myblog_users_v1';
const CURRENT_KEY = 'myblog_current_user_v1';

// 从 localStorage 读取用户列表，没有则使用 Mock 数据
function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('读取用户数据失败，使用 Mock 数据', err);
  }
  return mockUsers;
}

function readCurrentUsername() {
  try {
    return localStorage.getItem(CURRENT_KEY) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(readUsers);
  const [currentUsername, setCurrentUsername] = useState(readCurrentUsername);

  // 用户列表变化时持久化
  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (err) {
      console.warn('保存用户数据失败', err);
    }
  }, [users]);

  const user = useMemo(
    () => users.find((u) => u.username === currentUsername) || null,
    [users, currentUsername],
  );

  // 登录：验证用户名与密码
  const login = useCallback(
    (username, password) => {
      const name = username.trim();
      const target = users.find((u) => u.username.toLowerCase() === name.toLowerCase());
      if (!target) return { ok: false, message: '用户不存在，请先注册' };
      if (target.password !== password) return { ok: false, message: '密码错误，请重新输入' };
      setCurrentUsername(target.username);
      localStorage.setItem(CURRENT_KEY, target.username);
      return { ok: true, user: target };
    },
    [users],
  );

  // 注册：检查重名，创建用户并自动登录
  const register = useCallback(
    ({ username, password, nickname }) => {
      const name = username.trim();
      const exists = users.some((u) => u.username.toLowerCase() === name.toLowerCase());
      if (exists) return { ok: false, message: '该用户名已被注册，请换一个' };

      const displayName = nickname.trim() || name;
      const newUser = {
        id: `u${Date.now()}`,
        username: name,
        password,
        nickname: displayName,
        role: 'user',
        about: {
          ...defaultAboutInfoTemplate,
          name: displayName,
          avatar: '', // 留空时使用昵称首字作为头像
          email: '未设置邮箱',
          intro: '这个人很神秘，什么也没留下。',
          details: '欢迎来到我的博客！请登陆后完善您的个人信息！',
        },
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUsername(newUser.username);
      localStorage.setItem(CURRENT_KEY, newUser.username);
      return { ok: true, user: newUser };
    },
    [users],
  );

  const logout = useCallback(() => {
    setCurrentUsername(null);
    localStorage.removeItem(CURRENT_KEY);
  }, []);

  // 更新当前登录用户的个人资料
  const updateProfile = useCallback(
    (patch) => {
      if (!currentUsername) return { ok: false, message: '请先登录' };
      setUsers((prev) =>
        prev.map((u) =>
          u.username === currentUsername
            ? {
                ...u,
                nickname: patch.name || u.nickname,
                about: { ...u.about, ...patch },
              }
            : u,
        ),
      );
      return { ok: true };
    },
    [currentUsername],
  );

  // 根据用户名获取展示昵称（优先使用个人资料里的 name）
  const getUserDisplayName = useCallback(
    (username) => {
      const target = users.find((u) => u.username === username);
      return target?.about?.name || target?.nickname || username || '匿名作者';
    },
    [users],
  );

  const getUser = useCallback(
    (username) => users.find((u) => u.username === username) || null,
    [users],
  );

  const value = useMemo(
    () => ({
      user,
      users,
      login,
      register,
      logout,
      updateProfile,
      getUserDisplayName,
      getUser,
    }),
    [user, users, login, register, logout, updateProfile, getUserDisplayName, getUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth 必须在 AuthProvider 内使用');
  return ctx;
}
