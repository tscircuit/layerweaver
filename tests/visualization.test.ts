import { expect, test } from "bun:test"
import { LayerweaverSolver } from "lib/index"
import { getLastStepSvg } from "./fixtures/get-last-step-svg"

test("layerweaver solver visualization matches svg snapshot", () => {
  const solver = new LayerweaverSolver()

  solver.solve()

  expect(solver.visualize()).toMatchGraphicsSvg(import.meta.path, {
    backgroundColor: "white",
  })
  expect(getLastStepSvg(solver.visualize())).toMatchSvgSnapshot(
    import.meta.path,
    { svgName: "last-step" },
  )
})
