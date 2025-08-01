let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});
let perFoot = 0.3048;
let btn = document.querySelector(".btn");
let inp1 = document.querySelector(".inp1");
let inp2 = document.querySelector(".inp2");
let res = document.querySelector(".res");
btn.addEventListener("click",()=>{
let input1 = Number(inp1.value);
let input2 = Number(inp2.value);
let heightFoot = input2 * perFoot;
let height = heightFoot * heightFoot;
let bodyMeasureIndex = input1 / height;
let bmi = bodyMeasureIndex.toFixed(1);
if(input1 === + "" && input2 === + ""){
res.innerHTML = `Enter Weight & height`
}else{
    if(bmi <= 18.5){
    res.innerHTML = `BMI is ${bmi} . Your are Underwight.`;
    }else if(bmi >= 18.5 && bmi <= 24.9){
    res.innerHTML = `BMI is ${bmi} . Your Weight is Normal.`;
    }else if(bmi >= 25 && bmi <= 29.9){
    res.innerHTML = `BMI is ${bmi} . Your are Overweight.`;
    }else if(bmi >= 30){
        res.innerHTML = `BMI is ${bmi} . Your are Obese.`;
    }
}
});




