const inputBox =
document.getElementById("inputBox");
const list = 
document.getElementById("list");
// task add karne ka function
function addTask () {
    if (inputBox.value === "") {
        alert("please write something!");
    }else {
        let li = document.createElement("li");
        li.innerHTML = 
        inputBox.value;
        list.appendChild(li);
    // Delete button 
  let span = 
  document.createElement("button");
  span.innerHTML = "Delete";
   span.className = "delete-btn";
   li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}
// click events
list.addEventListener("click", function(e) {
    if (e.target.tagName === "LI")
    {
        e.target.classList.toggle("completed");
        saveData();
    } else if (e.target.tagName === "BUTTON") {
        e.target. parentElement.remove();
        saveData();
    }
}, false );

// data browser main save karne k liye karne ka liye
  function saveData() {
    localStorage.setItem("data", list.innerHTML);
  }

//   save kia hoa data wapis dikhane ka liya
function showTask() {
    list.innerHTML = 
    localStorage.getItem("data");
}
showTask();
