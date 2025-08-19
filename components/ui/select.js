import React from 'react'
import { Listbox, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { clsx } from 'clsx'

export function Select({ value, onValueChange, children, placeholder = "Select an option..." }) {
  return (
    <div className="relative">
      <Listbox value={value} onChange={onValueChange}>
        <div className="relative">
          <Listbox.Button className="relative w-full cursor-default rounded-md border border-input bg-background py-2 pl-3 pr-10 text-left shadow-sm focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring sm:text-sm">
            <span className="block truncate">{value || placeholder}</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </span>
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
              {children}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  )
}

export function SelectItem({ value, children, disabled = false }) {
  return (
    <Listbox.Option
      className={({ active }) =>
        clsx(
          "relative cursor-default select-none py-2 pl-10 pr-4",
          active ? "bg-primary text-primary-foreground" : "text-foreground",
          disabled && "opacity-50 cursor-not-allowed"
        )
      }
      value={value}
      disabled={disabled}
    >
      {({ selected, active }) => (
        <>
          <span className={clsx("block truncate", selected ? "font-medium" : "font-normal")}>
            {children}
          </span>
          {selected ? (
            <span
              className={clsx(
                "absolute inset-y-0 left-0 flex items-center pl-3",
                active ? "text-primary-foreground" : "text-primary"
              )}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
          ) : null}
        </>
      )}
    </Listbox.Option>
  )
}

export function SelectContent({ children }) {
  return <>{children}</>
}

export function SelectValue({ placeholder }) {
  return <span>{placeholder}</span>
}

export function SelectTrigger({ className, children, ...props }) {
  return (
    <div
      className={clsx(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}