import { Resvg } from "@resvg/resvg-js"
import { expect, type MatcherResult } from "bun:test"
import * as fs from "node:fs"
import * as path from "node:path"
import looksSame from "looks-same"

function svgToPngBuffer(svg: string, scale = 4): Buffer {
  const resvg = new Resvg(svg, {
    fitTo: {
      mode: "zoom",
      value: scale,
    },
    background: "black",
  })
  return resvg.render().asPng()
}

type SvgSnapshotOpts = {
  svgName?: string
  scale?: number
  tolerance?: number
}

async function toMatchSvgSnapshot(
  this: unknown,
  receivedMaybePromise: string | Promise<string>,
  testPathOriginal: string,
  opts: SvgSnapshotOpts = {},
): Promise<MatcherResult> {
  const { svgName, scale = 4, tolerance: tolerancePercent = 0.01 } = opts
  const received = await receivedMaybePromise
  const testPath = testPathOriginal
    .replace(/\.test\.tsx?$/, "")
    .replace(/\.test\.ts$/, "")
  const snapshotDir = path.join(path.dirname(testPath), "__snapshots__")
  const snapshotName = svgName
    ? `${path.basename(testPath)}-${svgName}.snap.svg`
    : `${path.basename(testPath)}.snap.svg`
  const filePath = path.join(snapshotDir, snapshotName)

  if (!fs.existsSync(snapshotDir)) {
    fs.mkdirSync(snapshotDir, { recursive: true })
  }

  const updateSnapshot =
    process.argv.includes("--update-snapshots") ||
    process.argv.includes("-u") ||
    Boolean(process.env["BUN_UPDATE_SNAPSHOTS"])
  const forceUpdate = Boolean(process.env["FORCE_BUN_UPDATE_SNAPSHOTS"])

  if (!fs.existsSync(filePath)) {
    console.log("Writing SVG snapshot to", filePath)
    fs.writeFileSync(filePath, received)
    return {
      message: () => `SVG snapshot created at ${filePath}`,
      pass: true,
    }
  }

  const existingSnapshot = fs.readFileSync(filePath, "utf-8")
  const receivedPng = svgToPngBuffer(received, scale)
  const existingPng = svgToPngBuffer(existingSnapshot, scale)

  const result: {
    equal: boolean
    diffBounds?: { left: number; right: number; top: number; bottom: number }
  } = await looksSame(receivedPng, existingPng, {
    strict: false,
    tolerance: 5,
    antialiasingTolerance: 4,
    ignoreCaret: true,
    shouldCluster: true,
    clustersSize: 10,
  })

  if (updateSnapshot) {
    if (!forceUpdate && result.equal) {
      return {
        message: () => "SVG snapshot matches",
        pass: true,
      }
    }
    console.log("Updating SVG snapshot at", filePath)
    fs.writeFileSync(filePath, received)
    return {
      message: () => `SVG snapshot updated at ${filePath}`,
      pass: true,
    }
  }

  if (result.equal) {
    return {
      message: () => "SVG snapshot matches",
      pass: true,
    }
  }

  const diffPath = filePath.replace(/\.snap\.svg$/, ".diff.png")
  const receivedPath = filePath.replace(/\.snap\.svg$/, ".received.svg")

  if (result.diffBounds) {
    const width = existingPng.readUInt32BE(16)
    const height = existingPng.readUInt32BE(20)
    const totalPixels = width * height
    const diffArea =
      (result.diffBounds.right - result.diffBounds.left) *
      (result.diffBounds.bottom - result.diffBounds.top)
    const diffPercentage = (diffArea / totalPixels) * 100
    const acceptableDiffPercentage = tolerancePercent * 100

    if (diffPercentage <= acceptableDiffPercentage) {
      return {
        message: () =>
          `SVG snapshot matches (${diffPercentage.toFixed(3)}% difference)`,
        pass: true,
      }
    }

    fs.writeFileSync(receivedPath, received)
    await looksSame.createDiff({
      reference: existingPng,
      current: receivedPng,
      diff: diffPath,
      highlightColor: "#ff00ff",
    })

    return {
      message: () =>
        `SVG snapshot differs by ${diffPercentage.toFixed(3)}% (threshold: ${acceptableDiffPercentage}%). Diff saved at ${diffPath}. Use BUN_UPDATE_SNAPSHOTS=1 to update the snapshot.`,
      pass: false,
    }
  }

  fs.writeFileSync(receivedPath, received)
  await looksSame.createDiff({
    reference: existingPng,
    current: receivedPng,
    diff: diffPath,
    highlightColor: "#ff00ff",
  })

  return {
    message: () => `SVG snapshot does not match. Diff saved at ${diffPath}`,
    pass: false,
  }
}

expect.extend({
  toMatchSvgSnapshot: toMatchSvgSnapshot as never,
})

declare module "bun:test" {
  interface Matchers<T = unknown> {
    toMatchSvgSnapshot(
      testPath: string,
      opts?: SvgSnapshotOpts,
    ): Promise<MatcherResult>
  }
}
