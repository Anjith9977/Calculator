
const displayData=(data)=>{

    const display = document.getElementById("output")
     
    display.value+=data    

}

const clearDisplay=()=>{
    const display = document.getElementById("output")

    display.value="";
    display.placeholder = 0
}

const Dlt=()=>{
    const display = document.getElementById("output")

    display.value = display.value.slice(0,-1)
}

const Result=()=>{
     const display = document.getElementById("output")

    try{
        display.value = eval(display.value)
    }
    catch(err){
        display.value=""
        display.placeholder = "Inavalid Expresssion!!"
    }
    finally{
        console.log("Task Completed");
        
    }
}

