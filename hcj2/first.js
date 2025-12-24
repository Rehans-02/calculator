const buttonEl=document.querySelectorAll("button");
const inputfieldEl=document.querySelector("#result");




for (let i=0;i<buttonEl.length;i++){
    buttonEl[i].addEventListener("click",()=>{
        const buttonvalue=buttonEl[i].textContent;
        if( buttonvalue==="C"){
            clearResult ();
            } else if(buttonvalue==="="){
                calculateResult();
            }
            else{
                appendValue(buttonvalue);
            }

    })
}

function clearResult(){
    inputfieldEl.value ="";
}



function calculateResult(){
    inputfieldEl.value= eval(inputfieldEl.value);
}




function appendValue(buttonvalue){
    inputfieldEl.value += buttonvalue;
}