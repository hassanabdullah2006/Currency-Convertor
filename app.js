const Base_URL = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// 1. Populate Dropdowns
for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "Selected";
        } else if (select.name === "to" && currCode === "PKR") {
            newOption.selected = "Selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// 2. Separate updateFlag Function
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

// 3. Fully Wrapped updateExchangeRate Function
const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;
    
    let response = await fetch(URL);
    let data = await response.json();
    
    let fromCurrencyKey = fromCurr.value.toLowerCase();
    let toCurrencyKey = toCurr.value.toLowerCase();
    
    let rate = data[fromCurrencyKey][toCurrencyKey];

    let finalAmt = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmt.toFixed(2)} ${toCurr.value}`;
};

// 4. Event Listeners
btn.addEventListener("click", (evt) => {
    evt.preventDefault(); 
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
});






































// const  Base_URL = "https://latest.currency-api.pages.dev/v1/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select");
// const btn = document.querySelector("form button")
// const fromCurr = document.querySelector(".from select");
// const toCurr = document.querySelector(".to select");
// const msg= document.querySelector(".msg");


// for(let select of dropdowns){
//  for (currCode in countryList){
//      let newOption  = document.createElement("option")
//      newOption.innerText= currCode;
//      newOption.value=currCode;
//      if(select.name === "from" && currCode === "USD"){
//         newOption.selected= "Selected"
//      }else if(select.name === "to" && currCode === "PKR"){
//         newOption.selected= "Selected"
//      }
//      select.append(newOption);
//  };
//  select.addEventListener(("change"), (evt)=>{
//     updateFlag(evt.target);
//  })
// };

// const updateExchangeRate = async () => {
//     let amount = document.querySelector(".amount input");
//     let amtVal = amount.value;
//     if (amtVal === "" || amtVal < 1) {
//         amtVal = 1;
//         amount.value = "1";
//     };


// const updateFlag = (element) => {
//    let currCode= element.value;
//    let countryCode = countryList[currCode];
//    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//    let img=element.parentElement.querySelector("img");
//    img.src = newSrc;
// };


// btn.addEventListener("click", (evt) => {
//     evt.preventDefault(); 
//     updateExchangeRate();

// });

//     const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;
    
//     let response = await fetch(URL);
//     let data = await response.json();
    
//     // 2. Extract the rates object, then grab the specific 'to' target rate
//     let fromCurrencyKey = fromCurr.value.toLowerCase();
//     let toCurrencyKey = toCurr.value.toLowerCase();
    
//     let rate = data[fromCurrencyKey][toCurrencyKey];

//     // 3. Calculate and update UI
//     let finalAmt = amtVal * rate;
//     msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmt.toFixed(2)} ${toCurr.value}`;
// }

// window.addEventListener("load", ()=>{
//     updateExchangeRate();
// })




// // btn.addEventListener("click", async (evt)=>{
// //     event.preventDefault();
// // let amount = document.querySelector(".amount input")
// // let amtVal = amount.value;
// // if(amtVal==="" || amtVal < 1){
// //     amtVal =1;
// //     amount.value = "1";
// // }
// // const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}/%${toCurr.value.toLowerCase()}.json`;
// // let response= await fetch(URL);
// // let data = await response.json();
// // let rate = data[toCurr.value.toLowerCase()]

// // let finalAmt = amtVal * rate;
// // msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`
// // })

