//step 1 declare variables
const userInput = document.getElementById("userInput");
const addToListBtn = document.getElementById("addToListBtn");
const groceryParent = document.getElementById("groceryParent");
const randomBtn = document.getElementById("randomBtn");
const randomParent = document.getElementById("randomParent");

let groceryList = [];
let groceryItem;


//step 2 set up a way to get local storage
const getLocalStorage = () => {
    groceryItem = localStorage.getItem("Grocery Items");

    if(groceryItem === null)
    {return []};
    return JSON.parse(groceryItem);
}

//step 3 set up a way to save the item to local storage

const saveToStorage = (groceryItem) => {
    let groceryList = getLocalStorage();

//if list does not include item, add to list
    if(!groceryList.includes(groceryItem)){
        groceryList.push(groceryItem);
    }
//set key and value and stringify
localStorage.setItem("Grocery Items", JSON.stringify(groceryList))
}

// step 4 create a function that removes item from storage

const removeFromStorage = (groceryItem) => {
    let groceryList = getLocalStorage();
    let groceryIndex = groceryList.indexOf(groceryItem);
    groceryList.splice(groceryIndex, 1);

    localStorage.setItem("Grocery Items", JSON.stringify(groceryList));
}

//step 5 create a function that displays items in storage


function DisplayList(){

groceryList = getLocalStorage();
groceryParent.innerHTML = "";
console.log(groceryList);
groceryList.forEach (groceryItem => {
console.log(groceryItem);
let p = document.createElement("p");
p.className = "px-5";

p.textContent = groceryItem;

const deleteBtn = document.createElement("button");
deleteBtn.className = "btn mx-2 btn-light rounded-5 border-danger btn-sm";
deleteBtn.textContent = "Remove";

deleteBtn.addEventListener("click", () => {
    removeFromStorage(groceryItem);
    p.remove();
})

p.appendChild (deleteBtn);
groceryParent.appendChild(p);
});
}



//step 6 create a button that adds items to the grocery list
addToListBtn.addEventListener("click", () => {
let groceryItem = userInput.value;
getLocalStorage();
saveToStorage(groceryItem);
DisplayList();
userInput.value = "";

})


// step 7 create an event listener that stores input into an array in local storage;

userInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        let groceryItem = userInput.value;
        getLocalStorage();
        saveToStorage(groceryItem);
        DisplayList();
        userInput.value = "";
    }
})

//step 8 create a randomizer that will display a prompt to buy a random item from the grocery list

function RandomReminder(){
   let groceryList = getLocalStorage();
   if(groceryList == "")
   {randomParent.textContent = "";
    let randomReminder = document.createElement("p");
    randomReminder.className = "pt-3";
   randomReminder.textContent = "No items to randomize!"
   randomParent.appendChild(randomReminder);
    }

   else {
    randomParent.textContent = "";
   let randomIndex =  Math.floor(Math.random() * groceryList.length);
   let randomItem = groceryList[randomIndex];

   let randomReminder = document.createElement("p");
    randomReminder.className = "pt-3";
   randomReminder.textContent = `Did you remember to buy ${randomItem.toUpperCase()}?`
   randomParent.appendChild(randomReminder);
   }
}

randomBtn.addEventListener("click", () => {
    RandomReminder();
})

