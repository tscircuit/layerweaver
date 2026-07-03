import { BaseSolver } from "@tscircuit/solver-utils"
import type { GraphicsObject } from "graphics-debug"

export interface LayerweaverInput {
  readonly label?: string
}

export interface LayerweaverOutput {
  readonly merged: boolean
}

export class LayerweaverSolver extends BaseSolver {
  private output: LayerweaverOutput | null = null

  constructor(private readonly input: LayerweaverInput = {}) {
    super()
  }

  override _step(): void {
    this.output = { merged: false }
    this.stats = { merged: false }
    this.solved = true
  }

  override getConstructorParams(): [LayerweaverInput] {
    return [this.input]
  }

  override getOutput(): LayerweaverOutput {
    if (!this.output) {
      throw new Error("LayerweaverSolver: getOutput() called before solved")
    }

    return this.output
  }

  override visualize(): GraphicsObject {
    return {
      points: [
        {
          x: 0,
          y: 0,
          label: this.input.label ?? "layerweaver",
          color: "#2563eb",
        },
      ],
      lines: [],
      rects: [],
      circles: [],
    }
  }

  computeProgress(): number {
    return this.solved ? 1 : 0
  }
}
