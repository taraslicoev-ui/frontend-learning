const hiMessage = document.getElementById('welcome')
const countdownEl = document.getElementById('countdown')
const startBtn = document.getElementById('start-btn')
const stopBtn = document.getElementById('stop-btn')
const clockEl = document.getElementById('clock')

setTimeout(() => {
  hiMessage.textContent = 'Добро пожаловать'
}, 3000)

let timer = 10
let intervalId = null

startBtn.addEventListener('click', () => {
  if (intervalId !== null) {
    return
  }
  if (timer === 0) {
    timer = 10
    countdownEl.textContent = timer
  }
  intervalId = setInterval(() => {
    timer--
    countdownEl.textContent = timer
    if (timer === 0) {
      countdownEl.textContent = 'Время вышло!'
      clearInterval(intervalId)
      intervalId = null
    }
  }, 1000)

})

stopBtn.addEventListener('click', () => {
  clearInterval(intervalId)
  intervalId = null
})

const updateClock = () => {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  clockEl.textContent = `${hours}:${minutes}:${seconds}`
}

updateClock()
setInterval(updateClock, 1000)