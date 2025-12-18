// 1)
const fs = require('fs');
const filePath = "./tasks.json" // this is a sample file it does not exsit yet, we want to do everything inside this json file...


// 5) mechanism to load the task... READ
// first functionality we are going to learn is how are we going to read a file, reading a file is equally difficult as making a web request so we will use try catch...
const loadTasks = ()=>{
    try {
       const dataBuffer = fs.readFileSync(filePath); // now this returns a data Buffer since we are reading from a file, data Buffer(raw bytes) is an object which we have to convert into a string so that we can further read it...

       const dataJSON = dataBuffer.toString(); // converts raw bytes --> readable text, required before JSON parsing. This data JSON it is different from regular JSON...

       return JSON.parse(dataJSON);

    } catch (error) {
        return [];
    }
}


// 6) this is to update the tasks.json file...WRITE
const saveTasks = (tasks)=>{
  const dataJSON = JSON.stringify(tasks); // first of all we will convert the object/array to JSON in order to save the file

  fs.writeFileSync(filePath, dataJSON); // to save the updated json file in the path!
} 

// 4) creating a method for addTask()... arrow function
// in order to add argument we have to first load the current argument, loading will happen through tasks.json and in that array we can go ahead and push it
const addTask = (argument)=>{
    const tasks = loadTasks(); // here tasks is the object that loadTasks reads and gets access to after parsing JSON.parse(dataJSON)
    
    tasks.push({argument}); // now i would like to first convert argument into an object before pushing it into the array...

    saveTasks(tasks); // 6) now we have to create a method to saveTasks as well

    console.log("task added", argument);
}


// 7) list the tasks

const listTasks = ()=>{
    const tasks = loadTasks(); // now this is the going to return an array, we are expecting an array...

    tasks.forEach((task, index) => {
       console.log(`${index + 1} --> ${task.argument}`) 
    });
}


const removeTask = (index) => {
    const tasks = loadTasks(); // to get the tasks.json array ...
    tasks.splice(index - 1, 1); // removing the argument from the array of object. 
    saveTasks(tasks); // now we have to save the new json file.
}


//3) in node world in order to grab the command and the argument...
const command = process.argv[2];
const argument = process.argv[3];


//2) structure of the command line application
if(command === 'add'){
    addTask(argument); // creating interfaces since this function/method has not been defined yet...
}else if(command === 'list'){
    listTasks();
}else if(command === 'remove'){
    removeTask(parseInt(argument));
}else console.log("command not found !");