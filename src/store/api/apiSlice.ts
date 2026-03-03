import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { User, Todo } from '../../types';

// Define the base API with token handling
const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:5000/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as any).auth?.accessToken || localStorage.getItem('accessToken');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Auth', 'Todos', 'Profile'],
  endpoints: (builder) => ({
    // Authentication endpoints
    register: builder.mutation({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),

    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth'],
    }),

    refreshToken: builder.mutation({
      query: (refreshToken) => ({
        url: '/auth/refresh-token',
        method: 'POST',
        body: { refreshToken },
      }),
      invalidatesTags: ['Auth'],
    }),

    getProfile: builder.query<User, void>({
      query: () => '/auth/profile',
      providesTags: ['Profile'],
    }),

    updateProfile: builder.mutation({
      query: (profileData) => ({
        url: '/auth/profile',
        method: 'PUT',
        body: profileData,
      }),
      invalidatesTags: ['Profile'],
    }),

    changePassword: builder.mutation({
      query: (passwordData) => ({
        url: '/auth/change-password',
        method: 'PUT',
        body: passwordData,
      }),
      invalidatesTags: ['Auth'],
    }),

    // Todo endpoints
    getTodos: builder.query<Todo[], { category?: string; priority?: string; search?: string }>({
      query: ({ category, priority, search }) => {
        const params = new URLSearchParams();
        if (category && category !== 'ALL') params.append('category', category);
        if (priority && priority !== 'ALL') params.append('priority', priority);
        if (search) params.append('search', search);
        
        return {
          url: `/todos${params.toString() ? '?' + params.toString() : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['Todos'],
    }),

    createTodo: builder.mutation<Todo, Omit<Todo, 'id' | 'createdAt' | 'subTasks'> & { subTasks?: any[] }>({
      query: (todo) => ({
        url: '/todos',
        method: 'POST',
        body: todo,
      }),
      invalidatesTags: ['Todos'],
    }),

    updateTodo: builder.mutation<Todo, { id: string; data: Partial<Todo> }>({
      query: ({ id, data }) => ({
        url: `/todos/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Todos'],
    }),

    deleteTodo: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    }),

    // Health check endpoint
    healthCheck: builder.query({
      query: () => '/health',
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
  useHealthCheckQuery,
} = apiSlice;