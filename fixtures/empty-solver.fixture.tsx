import { GenericSolverDebugger } from "@tscircuit/solver-utils/react"
import { useMemo } from "react"
import { LayerweaverSolver } from "lib/index"

export default function EmptySolverFixture() {
  const solver = useMemo(
    () => new LayerweaverSolver({ label: "layerweaver" }),
    [],
  )

  return <GenericSolverDebugger solver={solver} animationSpeed={25} />
}
