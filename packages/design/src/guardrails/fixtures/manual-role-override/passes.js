export function chromeOf(element) {
  return getComputedStyle(element).getPropertyValue('--ws-chrome')
}
