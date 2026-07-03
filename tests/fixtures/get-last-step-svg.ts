import { getSvgFromGraphicsObject, type GraphicsObject } from "graphics-debug"
import { getLastStepGraphicsObject } from "./get-last-step-graphics-object"

export function getLastStepSvg(graphicsObject: GraphicsObject): string {
  return getSvgFromGraphicsObject(getLastStepGraphicsObject(graphicsObject), {
    backgroundColor: "white",
  })
}
