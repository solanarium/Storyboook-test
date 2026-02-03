import { createContext, use } from 'react'

interface IToastContext {
  toast: Toast
}

type ToastAction = (message: string, options?: ToastOptions) => void

export interface Toast {
  success: ToastAction
  warning: ToastAction
  error: ToastAction
  info: ToastAction
}

export interface ToastData {
  id: string
  type: keyof Toast
  message: string
  options?: Omit<ToastOptions, 'duration'>
  close: () => void
}

export interface ToastOptions {
  duration?: number
  closable?: boolean
}

export const ToastContext = createContext<IToastContext | null>(null)

export const useToastContext = () => {
  const context = use(ToastContext)

  if (!context) {
    throw new Error('You can not use ToastContext without Provider!')
  }

  return context
}

export const useToaster = () => useToastContext().toast
