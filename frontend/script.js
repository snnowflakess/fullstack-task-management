const taskInput =
document.getElementById("taskInput");

const addTaskBtn =
document.getElementById("addTaskBtn");

const taskList =
document.getElementById("taskList");

const progressPercent =
document.getElementById("progressPercent");

const completedTasks =
document.getElementById("completedTasks");

const totalTasks =
document.getElementById("totalTasks");

const progressRing =
document.getElementById("progressRing");

const todayDate =
document.getElementById("todayDate");


// =====================================
// CURRENT DATE
// =====================================

const today = new Date();

todayDate.innerText =
today.toDateString();


// =====================================
// QUOTE SLIDER
// =====================================

const quotes = [

  {
    title:"Stay Productive ✨",
    text:"Organize your work with clarity and calm focus."
  },

  {
    title:"Focus Deeply 🌊",
    text:"Small consistent steps create big achievements."
  },

  {
    title:"Build Your Future 🚀",
    text:"Your discipline today creates tomorrow's success."
  },

  {
    title:"Summer Energy ☀️",
    text:"Flow through your tasks with creativity and ease."
  }

];

let currentQuote = 0;

const quoteTitle =
document.getElementById("quoteTitle");

const quoteText =
document.getElementById("quoteText");

function rotateQuotes(){

  currentQuote++;

  if(currentQuote >= quotes.length){
    currentQuote = 0;
  }

  quoteTitle.innerText =
  quotes[currentQuote].title;

  quoteText.innerText =
  quotes[currentQuote].text;

}

setInterval(rotateQuotes,3000);


// =====================================
// TASKS ARRAY
// =====================================

let tasks = [];


// =====================================
// FETCH TASKS FROM BACKEND
// =====================================

async function fetchTasks(){

  try{

    const response =
    await fetch("http://localhost:5000/api/tasks");

    const data =
    await response.json();

    tasks = data;

    renderTasks();

  }

  catch(error){

    console.log(error);

  }

}


// =====================================
// ADD TASK
// =====================================

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress",(e)=>{

  if(e.key === "Enter"){
    addTask();
  }

});

async function addTask(){

  const text =
  taskInput.value.trim();

  if(text === ""){
    return;
  }

  try{

    await fetch(
      "http://localhost:5000/api/tasks",
      {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          title:text,
          completed:false

        })

      }
    );

    taskInput.value = "";

    fetchTasks();

  }

  catch(error){

    console.log(error);

  }

}


// =====================================
// DELETE TASK
// =====================================

async function deleteTask(id){

  try{

    await fetch(
      `http://localhost:5000/api/tasks/${id}`,
      {

        method:"DELETE"

      }
    );

    fetchTasks();

  }

  catch(error){

    console.log(error);

  }

}


// =====================================
// TOGGLE COMPLETE
// =====================================

async function toggleTask(task){

  try{

    await fetch(

      `http://localhost:5000/api/tasks/${task._id}`,

      {

        method:"PUT",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          completed:!task.completed

        })

      }

    );

    fetchTasks();

  }

  catch(error){

    console.log(error);

  }

}


// =====================================
// RENDER TASKS
// =====================================

function renderTasks(){

  taskList.innerHTML = "";

  tasks.forEach((task)=>{

    const taskCard =
    document.createElement("div");

    taskCard.classList.add("task-item");

    if(task.completed){

      taskCard.classList.add("completed");

    }

    taskCard.innerHTML = `

      <div class="task-left">

        <div class="task-check"></div>

        <div>

          <h3>
            ${task.title}
          </h3>

          <p>
            Task Management
          </p>

        </div>

      </div>

      <button class="delete-btn">
        Delete
      </button>

    `;

    // TOGGLE COMPLETE

    const checkBtn =
    taskCard.querySelector(".task-check");

    checkBtn.addEventListener("click",()=>{

      toggleTask(task);

    });


    // DELETE

    const deleteBtn =
    taskCard.querySelector(".delete-btn");

    deleteBtn.addEventListener("click",()=>{

      deleteTask(task._id);

    });

    taskList.prepend(taskCard);

  });

  updateProgress();

}


// =====================================
// UPDATE PROGRESS
// =====================================

function updateProgress(){

  const total =
  tasks.length;

  const completed =
  tasks.filter(task => task.completed).length;

  let percent = 0;

  if(total > 0){

    percent =
    Math.round((completed / total) * 100);

  }

  progressPercent.innerText =
  `${percent}%`;

  completedTasks.innerText =
  completed;

  totalTasks.innerText =
  total;


  // PROGRESS RING

  const circumference = 440;

  const offset =
  circumference -
  (percent / 100) * circumference;

  progressRing.style.strokeDashoffset =
  offset;

}


// =====================================
// INITIAL LOAD
// =====================================

fetchTasks();