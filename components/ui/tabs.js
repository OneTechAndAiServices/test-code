import React from 'react'
import { Tab } from '@headlessui/react'
import { clsx } from 'clsx'

export function Tabs({ defaultValue, value, onValueChange, className, children, ...props }) {
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  const handleChange = (index) => {
    setSelectedIndex(index)
    if (onValueChange) {
      onValueChange(index)
    }
  }

  return (
    <Tab.Group selectedIndex={selectedIndex} onChange={handleChange}>
      <div className={clsx("w-full", className)} {...props}>
        {children}
      </div>
    </Tab.Group>
  )
}

export function TabsList({ className, children, ...props }) {
  return (
    <Tab.List
      className={clsx(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </Tab.List>
  )
}

export function TabsTrigger({ className, value, children, ...props }) {
  return (
    <Tab
      className={({ selected }) =>
        clsx(
          "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          selected
            ? "bg-background text-foreground shadow-sm"
            : "hover:bg-background/50",
          className
        )
      }
      {...props}
    >
      {children}
    </Tab>
  )
}

export function TabsContent({ className, value, children, ...props }) {
  return (
    <Tab.Panel
      className={clsx(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      {...props}
    >
      {children}
    </Tab.Panel>
  )
}