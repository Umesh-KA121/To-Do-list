const list = document.querySelector("#list-container");
const inputbox = document.querySelector("#input-box");
const btn = document.querySelector("button");

// wrong method

// btn.addEventListener("click",() => {
//     if(inputbox.value === ''){
//         alert("You must enter something");
//     }
//     else{
//         const li = document.createElement("li");
//         li.innerHTML = inputbox.value;
//         list.appendChild(li);
//         li.addEventListener("click", () => {
//             li.classList.add("checked");
//         })
//         let span = document.createElement("span");
//         span.innerHTML = "\u00d7";
//         li.appendChild(span);
//         span.addEventListener("click", () => {
//             span.parentElement.remove();
//         })
//     }
//     inputbox.value = '';
//     savedata();
// },false);


// correct method

function addTask() {
    if(inputbox.value === ''){
        alert("You must write something");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputbox.value = '';
    savedata();
}

list.addEventListener("click", (e) => {
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        savedata();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        savedata();
    }
},false);

function savedata()
{
    localStorage.setItem("data", list.innerHTML);
}

function showTask(){
    list.innerHTML = localStorage.getItem("data");
}

showTask();