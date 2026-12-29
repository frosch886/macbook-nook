function pinned() {
  const dock = hs.plist.fromFile(hs.fs.homeDirectory() + "/Library/Preferences/com.apple.dock.plist")
  const tiles = (dock && dock["persistent-apps"]) || []
  return tiles
    .map((tile) => tile["tile-data"] && tile["tile-data"]["bundle-identifier"])
    .filter((id) => id)
}

function plainRect(rect) {
  return rect && { x: rect.x, y: rect.y, w: rect.w, h: rect.h }
}

function list() {
  const dock = hs.application.matchingBundleID("com.apple.dock")
  const root = dock && hs.ax.applicationElement(dock)
  return (root && root.children()[0]) || null
}

const finder = "com.apple.finder"
const keys = [..."1234567890yu"]
const finderIndex = keys.indexOf("0")

function items(bar) {
  const found = []
  let finderItem = null
  for (const item of bar.children()) {
    if (item.subrole !== "AXApplicationDockItem") continue
    if (item.title === "Finder") {
      finderItem = item
    } else if (found.length < keys.length - 1) {
      found.push(item)
    }
  }
  if (finderItem) found.splice(finderIndex, 0, finderItem)
  return found
}

function apps() {
  const ids = pinned().slice(0, keys.length - 1)
  while (ids.length < keys.length - 1) ids.push(null)
  ids.splice(finderIndex, 0, finder)
  return ids
}

function icons() {
  const bar = list()
  if (!bar) return { bar: null, icons: [] }
  return {
    bar: plainRect(bar.frame),
    icons: items(bar).map((item) => plainRect(item.frame)),
  }
}

module.exports = { apps, icons, keys }
