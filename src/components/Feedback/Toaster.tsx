import { AnimatePresence } from 'motion/react'
import { type FC, type PropsWithChildren, useState } from 'react'

import {
  type Toast as IToast,
  ToastContext,
  type ToastData,
  type ToastOptions,
} from '../../context/ToastContext'
import { Toast } from './Toast'

export const Toaster: FC<PropsWithChildren> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastData[]>([])
  const createToast = (type: keyof IToast) => {
    return (message: string, options?: ToastOptions) => {
      const id = crypto.randomUUID()

      const timer = setTimeout(() => {
        setToasts((prev) => {
          return prev.filter((toast) => toast.id !== id)
        })
      }, options?.duration || 2000)

      setToasts((prev) => {
        return [
          ...prev,
          {
            id: id,
            type,
            message,
            options,
            close: function () {
              clearTimeout(timer)
              setToasts((prev) => {
                return prev.filter((toast) => toast.id !== id)
              })
            },
          },
        ]
      })
    }
  }

  return (
    <ToastContext
      value={{
        toast: {
          success: createToast('success'),
          error: createToast('error'),
          info: createToast('info'),
          warning: createToast('warning'),
        },
      }}
    >
      <div className="grid gap-2 fixed bottom-4 right-4">
        <AnimatePresence>
          {toasts.map((toast) => {
            return <Toast key={toast.id} toast={toast} />
          })}
        </AnimatePresence>
      </div>
      {children}
    </ToastContext>
  )
}
