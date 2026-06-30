import { ref, onMounted, onUnmounted } from 'vue'

export function useTypedText(items, typingSpeed = 80, deletingSpeed = 40, pauseDuration = 2000) {
  const displayText = ref('')
  let itemIndex = 0
  let charIndex = 0
  let isDeleting = false
  let timeoutId = null

  function tick() {
    const current = items[itemIndex]

    if (!isDeleting) {
      displayText.value = current.substring(0, charIndex + 1)
      charIndex++

      if (charIndex === current.length) {
        isDeleting = true
        timeoutId = setTimeout(tick, pauseDuration)
        return
      }
      timeoutId = setTimeout(tick, typingSpeed)
    } else {
      displayText.value = current.substring(0, charIndex - 1)
      charIndex--

      if (charIndex === 0) {
        isDeleting = false
        itemIndex = (itemIndex + 1) % items.length
        timeoutId = setTimeout(tick, 400)
        return
      }
      timeoutId = setTimeout(tick, deletingSpeed)
    }
  }

  onMounted(() => {
    timeoutId = setTimeout(tick, 500)
  })

  onUnmounted(() => {
    if (timeoutId) clearTimeout(timeoutId)
  })

  return { displayText }
}
