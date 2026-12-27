import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { mockPosts } from '../api/mockData';

const PostsContext = createContext(null);

const POSTS_KEY = 'myblog_posts_v1';

// 读取文章：优先从 localStorage 恢复，否则使用 Mock 数据
function readPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.warn('读取文章数据失败，使用 Mock 数据', err);
  }
  return mockPosts;
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(readPosts);

  // 文章列表变化时写入 localStorage，实现刷新后数据不丢失
  useEffect(() => {
    try {
      localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    } catch (err) {
      console.warn('保存文章数据失败', err);
    }
  }, [posts]);

  // 按时间倒序排列
  const sortedPosts = useMemo(
    () => [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)),
    [posts],
  );

  // 发布新文章
  const addPost = useCallback((data) => {
    const post = {
      ...data,
      id: String(Date.now()),
      date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      views: 0,
    };
    setPosts((prev) => [post, ...prev]);
    return post;
  }, []);

  // 编辑文章
  const updatePost = useCallback((id, patch) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, ...patch, updatedAt: dayjs().format('YYYY-MM-DD HH:mm:ss') }
          : p,
      ),
    );
    return id;
  }, []);

  // 删除文章
  const deletePost = useCallback((id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // 恢复演示数据（清空本地改动，回到初始 Mock 数据）
  const resetPosts = useCallback(() => {
    setPosts(mockPosts);
  }, []);

  const getPostById = useCallback(
    (id) => posts.find((p) => String(p.id) === String(id)) || null,
    [posts],
  );

  const value = useMemo(
    () => ({ posts, sortedPosts, addPost, updatePost, deletePost, resetPosts, getPostById }),
    [posts, sortedPosts, addPost, updatePost, deletePost, resetPosts, getPostById],
  );

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts 必须在 PostsProvider 内使用');
  return ctx;
}
