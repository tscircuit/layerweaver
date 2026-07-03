import { expect, test } from "bun:test"
import { LayerweaverSolver } from "lib/index"

test("layerweaver solver solves with an empty output", () => {
  const solver = new LayerweaverSolver()

  solver.solve()

  expect(solver.solved).toBe(true)
  expect(solver.getOutput()).toEqual({ merged: false })
  expect(solver.computeProgress()).toBe(1)
})
