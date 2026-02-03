import { X } from 'lucide-react'
import type { FC } from 'react'

import type { Toast as ToastType, ToastData } from '../../context/ToastContext'
import { classNames } from '../../helpers/classNames'

interface Props {
  toast: ToastData
}

const variants: Record<keyof ToastType, string> = {
  success: 'bg-green-500 text-white',
  error: 'bg-red-500 text-white',
  warning: 'bg-yellow-400 text-black',
  info: 'bg-blue-500 text-white',
}

export const Toast: FC<Props> = ({ toast }) => {
  const { message, type, options, close } = toast

  return (
    <div
      className={classNames(
        'min-w-30 max-w-sm px-4 py-3 rounded-2xl shadow-lg',
        variants[type],
        'transform transition-all duration-600 opacity-100 translate-y-0',
      )}
    >
      <div className="flex justify-between items-center">
        <span className="flex justify-center items-center">{message}</span>
        {options?.closable && (
          <button
            onClick={close}
            className="cursor-pointer ml-2 text-white hover:text-gray-200"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  )
}
