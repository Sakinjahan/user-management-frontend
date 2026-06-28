import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  User, 
  Task, 
  Todo,
  Team,
  UserSummary,
  AuthSuccessResponse, 
  RefreshSuccessResponse, 
  LogoutSuccessResponse, 
  RegisterPayload, 
  LoginPayload, 
  RefreshPayload 
} from '../../types';

// Create a base query with headers
const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:5000/api',
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

// Wrapper for success responses
interface ApiSuccessWrapper<T> {
  success: true;
  data?: T;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

interface ApiErrorWrapper {
  success: false;
  message: string;
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQuery,
  tagTypes: ['Auth', 'Tasks', 'Users', 'Teams', 'Dashboard'],
  endpoints: (builder) => ({
    // ===== Auth Endpoints =====
    register: builder.mutation<AuthSuccessResponse, RegisterPayload>({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),

    login: builder.mutation<AuthSuccessResponse, LoginPayload>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation<LogoutSuccessResponse, RefreshPayload>({
      query: (body) => ({
        url: '/auth/logout',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),

    refreshToken: builder.mutation<RefreshSuccessResponse, RefreshPayload>({
      query: (body) => ({
        url: '/auth/refresh',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),

    // ===== Health Endpoints =====
    health: builder.query<any, void>({
      query: () => '/health',
    }),

    healthDetails: builder.query<any, void>({
      query: () => '/health/details',
    }),

    // ===== Dashboard Endpoints =====
    getDashboardSummary: builder.query<
      {
        totalTasks: number;
        completedTasks: number;
        pendingTasks: number;
        weeklyPerformance: Array<{ day: string; completed: number; pending: number }>;
      },
      void
    >({
      query: () => ({
        url: '/dashboard/summary',
        method: 'GET',
      }),
      providesTags: ['Dashboard'],
      transformResponse: (response: ApiSuccessWrapper<any>) => response.data,
    }),

    // ===== Task Endpoints =====
    getTodos: builder.query<
      Task[],
      { status?: string; priority?: string; category?: string; search?: string; page?: number; limit?: number }
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        
        if (params.status && params.status !== 'ALL') {
          queryParams.append('status', params.status);
        }
        if (params.priority && params.priority !== 'ALL') {
          queryParams.append('priority', params.priority);
        }
        if (params.category && params.category !== 'ALL') {
          queryParams.append('category', params.category);
        }
        if (params.search) {
          queryParams.append('search', params.search);
        }
        if (params.page) {
          queryParams.append('page', params.page.toString());
        }
        if (params.limit) {
          queryParams.append('limit', params.limit.toString());
        }
        
        const queryString = queryParams.toString();
        return `/tasks${queryString ? `?${queryString}` : ''}`;
      },
      providesTags: ['Tasks'],
      transformResponse: (response: ApiSuccessWrapper<Task[]>) => response.data || [],
    }),

    getRecentTodos: builder.query<Task[], void>({
      query: () => '/tasks/recent',
      providesTags: ['Tasks'],
      transformResponse: (response: ApiSuccessWrapper<Task[]>) => response.data || [],
    }),

    getUpcomingTodos: builder.query<Task[], void>({
      query: () => '/tasks/upcoming',
      providesTags: ['Tasks'],
      transformResponse: (response: ApiSuccessWrapper<Task[]>) => response.data || [],
    }),

    createTodo: builder.mutation<
      Task,
      {
        title: string;
        description?: string;
        priority: string;
        category: string;
        dueDate?: string;
        assignedTo?: string[];
      }
    >({
      query: (task) => ({
        url: '/tasks',
        method: 'POST',
        body: task,
      }),
      invalidatesTags: ['Tasks', 'Dashboard'],
      transformResponse: (response: ApiSuccessWrapper<Task>) => response.data,
    }),

    updateTodo: builder.mutation<
      Task,
      {
        id: string;
        data: {
          title?: string;
          description?: string;
          status?: string;
          priority?: string;
          category?: string;
          dueDate?: string;
          progress?: number;
          assignedTo?: string[];
        };
      }
    >({
      query: ({ id, data }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Tasks', 'Dashboard'],
      transformResponse: (response: ApiSuccessWrapper<Task>) => response.data,
    }),

    completeTodo: builder.mutation<
      { _id: string; status: string; progress: number },
      string
    >({
      query: (id) => ({
        url: `/tasks/${id}/complete`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Tasks', 'Dashboard'],
      transformResponse: (response: ApiSuccessWrapper<any>) => response.data,
    }),

    updateTodoProgress: builder.mutation<
      { _id: string; progress: number; status: string },
      { id: string; progress: number }
    >({
      query: ({ id, progress }) => ({
        url: `/tasks/${id}/progress`,
        method: 'PATCH',
        body: { progress },
      }),
      invalidatesTags: ['Tasks', 'Dashboard'],
      transformResponse: (response: ApiSuccessWrapper<any>) => response.data,
    }),

    deleteTodo: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Tasks', 'Dashboard'],
      transformResponse: (response: ApiSuccessWrapper<any>) => ({ message: response.message || 'Task deleted' }),
    }),

    // ===== User Endpoints =====
    getUsers: builder.query<UserSummary[], { search?: string }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.search) {
          queryParams.append('search', params.search);
        }
        const queryString = queryParams.toString();
        return `/users${queryString ? `?${queryString}` : ''}`;
      },
      providesTags: ['Users'],
      transformResponse: (response: ApiSuccessWrapper<UserSummary[]>) => response.data || [],
    }),

    // ===== Team Endpoints =====
    getTeam: builder.query<Team, string>({
      query: (teamId) => `/teams/${teamId}`,
      providesTags: ['Teams'],
      transformResponse: (response: ApiSuccessWrapper<Team>) => response.data,
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useHealthQuery,
  useHealthDetailsQuery,
  useGetDashboardSummaryQuery,
  useGetTodosQuery,
  useGetRecentTodosQuery,
  useGetUpcomingTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useCompleteTodoMutation,
  useUpdateTodoProgressMutation,
  useDeleteTodoMutation,
  useGetUsersQuery,
  useGetTeamQuery,
} = apiSlice;