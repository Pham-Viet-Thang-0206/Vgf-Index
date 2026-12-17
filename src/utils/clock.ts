import { formatTime } from "./format";
let intervalID: ReturnType<typeof setInterval> | null = null
function updateClock() {
  const clock = document.querySelector("#clock")
  if (!clock) return
  clock.textContent = formatTime()
}

export function initClock() {
  if (!intervalID) {
    updateClock()
    intervalID = setInterval(updateClock, 1000)
  }
}