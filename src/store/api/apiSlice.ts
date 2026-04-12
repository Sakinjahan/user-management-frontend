import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { User, Todo, Priority, Category } from '../../types';
import { mockAuthService } from '../../services/mockAuth';

// Create a base query with headers
const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:5000/api', // Adjust this to match your backend URL
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// Manage mock state with localStorage persistence
const STORAGE_KEY = 'zentask_todos';

const loadMockTodos = (): Todo[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse stored todos');
    }
  }
  return [
    {
      id: '1',
      title: 'Complete project documentation',
      description: 'Write comprehensive documentation for the new feature',
      completed: false,
      priority: Priority.HIGH,
      category: Category.WORK,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      createdAt: new Date().toISOString(),
      subTasks: [],
      activities: [{
        id: '1',
        action: 'created',
        performedBy: 'System',
        timestamp: new Date().toISOString(),
        details: 'Task was created'
      }]
    },
    {
      id: '2',
      title: 'Buy groceries',
      description: 'Get milk, bread, and eggs from the store',
      completed: true,
      priority: Priority.MEDIUM,
      category: Category.PERSONAL,
      dueDate: new Date().toISOString(),
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      subTasks: [],
      activities: [{
        id: '2',
        action: 'created',
        performedBy: 'System',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        details: 'Task was created'
      }]
    }
  ];
};

const saveMockTodos = (todos: Todo[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

let mockTodos: Todo[] = loadMockTodos();

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQuery,
  tagTypes: ['Auth', 'Todos', 'Profile'],
  endpoints: (builder) => ({
    // Authentication endpoints
    register: builder.mutation({
      queryFn: async (credentials: { fullName: string; email: string; password: string }) => {
        try {
          const result = await mockAuthService.register(credentials.email, credentials.password, credentials.fullName);
          return { data: result };
        } catch (error: any) {
          return { error: { status: 400, data: { message: error.message } } };
        }
      },
      invalidatesTags: ['Auth'],
    }),

    login: builder.mutation({
      queryFn: async (credentials: { email: string; password: string }) => {
        try {
          const result = await mockAuthService.login(credentials.email, credentials.password);
          return { data: result };
        } catch (error: any) {
          return { error: { status: 400, data: { message: error.message } } };
        }
      },
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation({
      queryFn: async () => {
        return { data: { message: 'Logged out successfully' } };
      },
      invalidatesTags: ['Auth'],
    }),

    refreshToken: builder.mutation({
      queryFn: async (body: { refreshToken: string }) => {
        return { 
          data: { 
            accessToken: 'mock-access-token-' + Date.now(),
            refreshToken: 'mock-refresh-token-' + Date.now()
          } 
        };
      },
      invalidatesTags: ['Auth'],
    }),

    getProfile: builder.query<User, void>({
      queryFn: async () => {
        const token = localStorage.getItem('accessToken');
        if (!token) {
          return { error: { status: 401, data: { message: 'Not authenticated' } } };
        }
        return {
          data: {
            id: '1',
            email: 'user@example.com',
            name: 'Mock User',
            createdAt: new Date().toISOString(),
          }
        };
      },
      providesTags: ['Profile'],
    }),

    updateProfile: builder.mutation({
      queryFn: async (profileData: any) => {
        // Mock profile update
        return { data: { ...profileData, id: '1' } };
      },
      invalidatesTags: ['Profile'],
    }),

    changePassword: builder.mutation({
      queryFn: async (body: any) => {
        return { data: { message: 'Password changed successfully' } };
      },
      invalidatesTags: ['Auth'],
    }),

    // Todo endpoints - Mock implementation
    getTodos: builder.query<Todo[], { category?: string; priority?: string; search?: string }>({
      queryFn: async ({ category, priority, search }) => {
        let filteredTodos = [...mockTodos];
        
        if (category && category !== 'ALL') {
          filteredTodos = filteredTodos.filter(todo => todo.category === category);
        }
        
        if (priority && priority !== 'ALL') {
          filteredTodos = filteredTodos.filter(todo => todo.priority === priority);
        }
        
        if (search) {
          filteredTodos = filteredTodos.filter(todo => 
            todo.title.toLowerCase().includes(search.toLowerCase()) ||
            todo.description?.toLowerCase().includes(search.toLowerCase())
          );
        }
        
        saveMockTodos(mockTodos);
        return { data: filteredTodos };
      },
      providesTags: ['Todos'],
    }),

    createTodo: builder.mutation<Todo, Omit<Todo, 'id' | 'createdAt' | 'subTasks' | 'activities'> & { subTasks?: any[] }>({
      queryFn: async (todo, queryApi) => {
        const state = queryApi.getState() as any;
        const user = state.auth?.user;
        const userName = user ? user.name : 'Unknown User';
        
        const newTodo: Todo = {
          ...todo,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          subTasks: todo.subTasks || [],
          activities: [{
            id: Date.now().toString(),
            action: 'created',
            performedBy: userName,
            timestamp: new Date().toISOString(),
            details: 'Task was created'
          }]
        };
        mockTodos = [newTodo, ...mockTodos];
        saveMockTodos(mockTodos);
        return { data: newTodo };
      },
      invalidatesTags: ['Todos'],
    }),

    updateTodo: builder.mutation<Todo, { id: string; data: Partial<Todo> & { customActivityMessage?: string } }>({
      queryFn: async ({ id, data }, queryApi) => {
        const existingTodoIndex = mockTodos.findIndex(t => t.id === id);
        if (existingTodoIndex >= 0) {
          const state = queryApi.getState() as any;
          const user = state.auth?.user;
          const userName = user ? user.name : 'Unknown User';

          const oldTodo = mockTodos[existingTodoIndex];
          const newActivities = oldTodo.activities ? [...oldTodo.activities] : [];
          
          let action = 'updated';
          let details = 'Task details updated';
          
          if (data.customActivityMessage) {
            action = 'commented';
            details = data.customActivityMessage;
          } else if (data.completed !== undefined && data.completed !== oldTodo.completed) {
            action = data.completed ? 'completed' : 'reopened';
            details = data.completed ? 'Task was marked as completed' : 'Task was reopened';
          }

          const updatePayload = { ...data };
          delete updatePayload.customActivityMessage;

          newActivities.push({
            id: Date.now().toString(),
            action,
            performedBy: userName,
            timestamp: new Date().toISOString(),
            details
          });

          mockTodos[existingTodoIndex] = { 
            ...oldTodo, 
            ...updatePayload, 
            activities: newActivities 
          };
          saveMockTodos(mockTodos);
          return { data: mockTodos[existingTodoIndex] };
        }
        return { error: { status: 404, data: { message: 'Todo not found' } } };
      },
      invalidatesTags: ['Todos'],
    }),

    deleteTodo: builder.mutation<{ message: string }, string>({
      queryFn: async (id) => {
        mockTodos = mockTodos.filter(t => t.id !== id);
        saveMockTodos(mockTodos);
        return { data: { message: 'Todo deleted successfully' } };
      },
      invalidatesTags: ['Todos'],
    }),

    // Health check endpoint
    healthCheck: builder.query({
      queryFn: async () => {
        return { data: { status: 'OK', message: 'Mock API is running' } };
      },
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