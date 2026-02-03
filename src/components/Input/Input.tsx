import { Eye, EyeOff, X } from 'lucide-react'
import { type FC, useId, useState } from 'react'

interface PasswordType {
  type: 'password'
  label?: string
}

interface TextType {
  type: 'text'
  clearable?: boolean
  label?: string
}

export const Input: FC<PasswordType | TextType> = (props) => {
  const [value, setValue] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const id = useId()

  const inputType =
    props.type === 'password' && showPassword ? 'text' : props.type

  return (
    <div className="space-y-2">
      {props.label && (
        <label htmlFor={id} className="text-gray-700 font-medium">
          {props.label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={inputType}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type here"
          className="w-full border border-gray-300 rounded-md p-2 pr-10
              placeholder:text-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              hover:border-gray-400 selection:bg-blue-200 selection:text-blue-900
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-colors duration-150"
        />
        {props.type === 'password' ? (
          <button
            type="button"
            className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        ) : (
          props.clearable &&
          value && (
            <button
              type="button"
              className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              onClick={() => setValue('')}
            >
              <span className="sr-only">clear input</span>
              <X size={16} />
            </button>
          )
        )}
      </div>
    </div>
  )
}
