import { useDispatch } from 'react-redux';
import { useLoginMutation, useLogoutMutation, useRegisterMutation } from '../store/api/apiSlice';
import { setCredentials, logout as logoutAction } from '../store/slices/authSlice';
import { useAppSelector } from './reduxHooks';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAppSelector((state) => state.auth);
  const [loginMutation, { isLoading: isLoginLoading }] = useLoginMutation();
  const [logoutMutation, { isLoading: isLogoutLoading }] = useLogoutMutation();
  const [registerMutation, { isLoading: isRegisterLoading }] = useRegisterMutation();

  const login = async (email: string, password: string) => {
    try {
      const data = await loginMutation({ email, password }).unwrap();
      dispatch(setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken
      }));
      return data;
    } catch (error) {
      throw error;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const data = await registerMutation({ name, email, password }).unwrap();
      dispatch(setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken
      }));
      return data;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await logoutMutation({ refreshToken }).unwrap();
      }
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      dispatch(logoutAction());
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading: isAuthLoading || isLoginLoading || isLogoutLoading || isRegisterLoading,
    isLoginLoading,
    isRegisterLoading,
    login,
    logout,
    register
  };
};
