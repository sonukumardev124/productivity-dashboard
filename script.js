function openFeatures() {
         var allElems = document.querySelectorAll('.elem')
         var FullElemsPage = document.querySelectorAll('.fullElem')
         var FullElemsBackBtn = document.querySelectorAll('.fullElem .back')

         allElems.forEach(function (elem) {
                  elem.addEventListener('click', function () {
                           FullElemsPage[elem.id].style.display = 'block'
                  })
         })
         FullElemsBackBtn.forEach(function (back) {
                  back.addEventListener('click', function () {
                           FullElemsPage[back.id].style.display = 'none'
                  })
         })
}
openFeatures()

function todoList() {

         var currentTask = []

         if (localStorage.getItem('currentTask')) {
                  currentTask = JSON.parse(localStorage.getItem('currentTask'))
         } else {
                  console.log('Task list is empty');
         }

         function renderTask() {
                  let allTask = document.querySelector('.allTask')
                  let sum = ''
                  currentTask.forEach(function (elem, idx) {
                           sum = sum + ` <div class="task">
                  <h5>${elem.task}<span class=${elem.imp}>imp</span></h5>
                  <button id=${idx}>Mark as Completed</button>
                  </div>`
                  })
                  allTask.innerHTML = sum;
                  localStorage.setItem('currentTask', JSON.stringify(currentTask))

                  var markcompletedBtn = document.querySelectorAll('.task button')
                  markcompletedBtn.forEach(function (btn) {
                           btn.addEventListener('click', function () {
                                    currentTask.splice(btn.id, 1)
                                    renderTask()

                           })
                  })
         }
         renderTask()
         let form = document.querySelector('.addTask form')
         let taskInput = document.querySelector('.addTask form  #task-input')
         let taskDetailsInput = document.querySelector('.addTask form textarea')
         let taskCheckbox = document.querySelector('.addTask form #check')

         form.addEventListener('submit', function (e) {
                  e.preventDefault()
                  currentTask.push(
                           {
                                    task: taskInput.value,
                                    details: taskDetailsInput.value,
                                    imp: taskCheckbox.checked
                           }
                  )
                  renderTask()

                  taskCheckbox.checked = false
                  taskInput.value = ''
                  taskDetailsInput.value = ''

         })

}

todoList()

function dailyPlanner() {
         var dayPlanner = document.querySelector('.day-planner')
         var dayPlannerData = JSON.parse(localStorage.getItem('dayPlanData')) || {}
         var hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`)
         var wholeDaySome = ''
         hours.forEach(function (elem, idx) {
                  var savedData = dayPlannerData[idx] || ''
                  wholeDaySome = wholeDaySome + `<div class="day-planner-time">
         <p>${elem}</p>
         <input id="${idx}" type="text" placeholder="..." value="${savedData}" >
         </div>`
         })

         dayPlanner.innerHTML = wholeDaySome
         var dayPlannerInput = document.querySelectorAll('.day-planner input')
         dayPlannerInput.forEach(function (elem) {
                  elem.addEventListener('input', function () {
                           dayPlannerData[elem.id] = elem.value
                           localStorage.setItem('dayPlanData', JSON.stringify(dayPlannerData))
                  })
         })
}
dailyPlanner()


function pomodoroTimer() {
         let timer = document.querySelector('.pomo-timer h1')
         var startBtn = document.querySelector('.pomo-timer .start-timer')
         var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
         var resetBtn = document.querySelector('.pomo-timer .reset-timer')
         var session = document.querySelector('.pomodoro-fullpage .session')

         var isWorkSession = true

         let timerInterval = null
         let totalSeconds = 25 * 60
         function updateTimer() {
                  let minutes = Math.floor(totalSeconds / 60)
                  let seconds = totalSeconds % 60
                  timer.innerHTML = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
         }

         function startTimer() {
                  clearInterval(timerInterval)
                  if (isWorkSession) {
                           timerInterval = setInterval(function () {
                                    if (totalSeconds > 0) {
                                             totalSeconds--
                                             updateTimer()
                                    } else {
                                             isWorkSession = false
                                             clearInterval(timerInterval)
                                             timer.innerHTML = '05:00'
                                             session.innerHTML = 'Take a Break'
                                             session.style.backgroundColor = 'var(--blue)'
                                             totalSeconds = 5 * 60
                                    }
                                    // updateTimer()
                           }, 10)
                  } else {
                           timerInterval = setInterval(function () {
                                    if (totalSeconds > 0) {
                                             totalSeconds--
                                             updateTimer()
                                    } else {
                                             isWorkSession = true
                                             clearInterval(timerInterval)
                                             timer.innerHTML = '25:00'
                                             session.innerHTML = 'Work Session'
                                             session.style.backgroundColor = 'var(--green)'
                                             totalSeconds = 25 * 60
                                    }
                                    // updateTimer()
                           }, 10)
                  }
         }

         function pauseTimer() {
                  clearInterval(timerInterval)
         }
         function resetTimer() {
                  totalSeconds = 25 * 60
                  isWorkSession = true
                  clearInterval(timerInterval)
                  session.innerHTML = 'Work session'
                  session.style.backgroundColor = 'var(--green)'
                  updateTimer()
         }
         startBtn.addEventListener('click', startTimer)
         pauseBtn.addEventListener('click', pauseTimer)
         resetBtn.addEventListener('click', resetTimer)

         updateTimer()
}
pomodoroTimer()

function wheatherFuncationality() {
         var apiKey = '87cf32deedd9442793a70453250305'
         var city = "hazaribag";


         var header1Time = document.querySelector('.header1 h1')
         var header1Date = document.querySelector('.header1 h2')
         var header2Temp = document.querySelector('.header2 h2')
         var header2Condition = document.querySelector('.header2 h4')
         var precipitation = document.querySelector('.header2 .precipitation')
         var humidity = document.querySelector('.header2 .humidity')
         var wind = document.querySelector('.header2 .wind')

         var data = null

         async function weatherApiCall() {
                  var response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
                  data = await response.json()
                  console.log(data.current);
                  header2Temp.innerHTML = `${data.current.temp_c}°C`
                  header2Condition.innerHTML = `${data.current.condition.text}`
                  wind.innerHTML = `Wind: ${data.current.wind_kph}km/h`
                  humidity.innerHTML = `Humidity: ${data.current.humidity}%`
                  precipitation.innerHTML = `Heat Index: ${data.current.heatindex_c}%`
         }
         weatherApiCall()

         function timeDate() {
                  const totalDaysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
                  const totalMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

                  var date = new Date();
                  var dayOfWeek = totalDaysOfWeek[date.getDay()];
                  var hours = date.getHours();
                  var minutes = date.getMinutes();
                  var seconds = date.getSeconds();
                  var tarikh = date.getDate();
                  var month = totalMonths[date.getMonth()];
                  var year = date.getFullYear();

                  var ampm = hours >= 12 ? "PM" : "AM";
                  hours = hours % 12 || 12;

                  header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;
                  header1Date.innerHTML = `${tarikh} ${month} ${year}`;
         }

         setInterval(() => {
                  timeDate();
         }, 1000);

         timeDate();
}
wheatherFuncationality()


function changeTheme() {
         var theme = document.querySelector('.theme')
         var rootElement = document.documentElement
         var flag = 0
         theme.addEventListener('click', function () {

                  // --pri: #f8f4E1;
                  // --sec: #4E1F00;
                  // --tri1: #FEBA17;
                  // --tri2: #74512D;

                  if (flag == 0) {
                           rootElement.style.setProperty('--pri', '#f8f4E1')
                           rootElement.style.setProperty('--sec', '#4E1F00')
                           rootElement.style.setProperty('--tri1', '#FEBA17')
                           rootElement.style.setProperty('--tri2', '#74512D')
                           flag = 1
                  } else if (flag == 1) {
                           rootElement.style.setProperty('--pri', '#FFF0C4')
                           rootElement.style.setProperty('--sec', '#660B05')
                           rootElement.style.setProperty('--tri1', '#8C1007')
                           rootElement.style.setProperty('--tri2', '#734046')
                           flag = 2
                  } else if (flag == 2) {
                           rootElement.style.setProperty('--pri', '#454040')
                           rootElement.style.setProperty('--sec', '#605B51')
                           rootElement.style.setProperty('--tri1', '#A13333')
                           rootElement.style.setProperty('--tri2', '#435663')
                           flag = 0
                  }
         })
}
changeTheme()