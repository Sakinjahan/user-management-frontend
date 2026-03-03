import { toast, ToastPosition } from 'react-toastify';

// Configure toast defaults
export const toastConfig = {
  position: "top-right" as ToastPosition,
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "light" as const,
};

// Success toast
export const showSuccessToast = (message: string) => {
  toast.success(message, {
    ...toastConfig,
    autoClose: 2000,
  });
};

// Error toast
export const showErrorToast = (message: string) => {
  toast.error(message, {
    ...toastConfig,
    autoClose: 3000,
  });
};

// Info toast
export const showInfoToast = (message: string) => {
  toast.info(message, {
    ...toastConfig,
    autoClose: 2500,
  });
};

// Warning toast
export const showWarningToast = (message: string) => {
  toast.warn(message, {
    ...toastConfig,
    autoClose: 3000,
  });
};

// Loading toast
export const showLoadingToast = (message: string) => {
  return toast.loading(message, {
    ...toastConfig,
    autoClose: false,
  });
};

// Update loading toast
export const updateLoadingToast = (id: any, message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success') => {
  toast.update(id, {
    render: message,
    type,
    isLoading: false,
    ...toastConfig,
    autoClose: 2000,
  });
};