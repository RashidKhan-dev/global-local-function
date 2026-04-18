let globalVar = "Global"; 

function checkScope() {
  let localVar = "Local"; 
  console.log(globalVar); 
  console.log(localVar); 
}

checkScope();
