const dock = require("./dock")

let current = null
let previous = null

function track(app) {
  if (!app || app.kind !== "standard" || !app.bundleID || app.bundleID === current) return
  previous = current
  current = app.bundleID
}

function start() {
  track(hs.application.frontmost())
  hs.application.on("didActivate", track)
}

function stop() {
  hs.application.off("didActivate", track)
  current = null
  previous = null
}

function nextWindow(app) {
  const windows = app.visibleWindows
    .filter((window) => window.isStandard)
    .sort((a, b) => a.id - b.id)
  if (windows.length < 2) return null
  const focused = app.focusedWindow
  const index = windows.findIndex((window) => focused && window.id === focused.id)
  return windows[(index + 1) % windows.length]
}

function toggle(position) {
  const id = dock.apps()[position - 1]
  if (!id) return

  const front = hs.application.frontmost()
  if (!front || front.bundleID !== id) {
    hs.application.launchOrFocus(id)
    return
  }

  const next = nextWindow(front)
  if (next) {
    next.focus()
  } else if (previous && previous !== id && hs.application.matchingBundleID(previous)) {
    hs.application.launchOrFocus(previous)
  } else {
    front.hide()
  }
}

const bindings = {}
const defaultHotkeys = {}
for (let position = 1; position <= dock.keys.length; position++) {
  bindings["app" + position] = () => toggle(position)
  defaultHotkeys["app" + position] = [["cmd"], dock.keys[position - 1]]
}

module.exports = { bindings, defaultHotkeys, start, stop }
