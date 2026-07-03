import type { GraphicsObject } from "graphics-debug"

type StepGraphics = {
  step?: number
}

export function getLastStepGraphicsObject(
  graphicsObject: GraphicsObject,
): GraphicsObject {
  const allSteps = [
    ...(graphicsObject.lines?.map((line: StepGraphics) => line.step) ?? []),
    ...(graphicsObject.points?.map((point: StepGraphics) => point.step) ?? []),
    ...(graphicsObject.circles?.map((circle: StepGraphics) => circle.step) ??
      []),
    ...(graphicsObject.rects?.map((rect: StepGraphics) => rect.step) ?? []),
  ].filter((step): step is number => step !== undefined)

  const maxStep = Math.max(...allSteps, -1)

  return {
    lines:
      graphicsObject.lines?.filter(
        (line: StepGraphics) => line.step === maxStep,
      ) ?? [],
    points:
      graphicsObject.points?.filter(
        (point: StepGraphics) => point.step === maxStep,
      ) ?? [],
    circles:
      graphicsObject.circles?.filter(
        (circle: StepGraphics) => circle.step === maxStep,
      ) ?? [],
    rects:
      graphicsObject.rects?.filter(
        (rect: StepGraphics) => rect.step === maxStep,
      ) ?? [],
  }
}
