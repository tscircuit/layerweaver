import type React from "react"

export default function CosmosDecorator({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
