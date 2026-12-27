import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * 路由守卫：包裹需要登录才能访问的页面。
 * 未登录时重定向到登录页，并通过 redirect 参数记录原访问地址，
 * 登录成功后跳回原来想访问的页面。
 */
export default function PrivateRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  return children;
}
