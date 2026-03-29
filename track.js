let submit=document.querySelector("#submit");
let form = document.querySelector("#form");
let outer1=document.querySelector("#outer1");
let outer2=document.querySelector("#outer2");
let amount=document.querySelector("#amount");
let type=document.querySelector("#type");
let cat=document.querySelector("#cat");
let date=document.querySelector("#date");
let table=document.querySelector("#table");
let tbody=document.querySelector("#tbody");
let close=document.querySelector("#btn");
let nb=document.querySelector("#nb");
let ti=document.querySelector("#ti");
let te=document.querySelector("#te");
let chart=document.querySelector("#chart");


let arr=[];

outer2.classList.add("hide");


let ch= new Chart(chart, {
    type: "pie",
    data: {
        labels: [],
        datasets: [{
            data: [],
            backgroundColor: ["#ff6b6b", "#feca57", "#48dbfb", "#1dd1a1"]
        }]
    }
});


let saved = localStorage.getItem("transactions");
if (saved) {
    arr = JSON.parse(saved);
    render();
    updatechart();
}





form.addEventListener("submit",(e)=>{
    e.preventDefault();
    outer1.classList.add("hide");
    outer2.classList.remove("hide");
    updating();
})

function updating(){
    // outer1.classList.add("hide");
    // outer2.classList.remove("hide");

    if(amount.value < 0){
            alert("enter the valid amount");
            amount.value = 1;
        }
    let trans={
        "amount":amount.value,
        "type":type.value,
        "cat":cat.value,
        "date":date.value
    };

    arr.push(trans);
    localStorage.setItem("transactions", JSON.stringify(arr));
    render();
    updatechart();
}

function render(){
    tbody.innerHTML = "";
     let totalExpense = 0;
     let totalincome = 0;
    arr.forEach(tx => {
       let row=document.createElement("tr");
       row.innerHTML = `
      <td>${tx.amount}</td>
      <td>${tx.type}</td>
      <td>${tx.cat}</td>
      <td>${tx.date}</td>
      `;
      tbody.appendChild(row);

       if (tx.type === "expense") {
      totalExpense += Number(tx.amount);
    }
    if(tx.type ==="income"){
        totalincome+=Number(tx.amount);
    }
    });
      te.innerText = `₹${totalExpense}`;
      ti.innerText = `₹${totalincome}`;
      nb.innerText = totalincome-totalExpense;
}


function getchart(){
    let summary={};
    arr.forEach(tx=>{
        if(tx.type ==="expense"){
            if(summary[tx.cat]){
                summary[tx.cat]+=Number(tx.amount);
            }
            else{
                summary[tx.cat]=Number(tx.amount);
            }
        }
    });
    return summary;
}

function updatechart(){
    let summary=getchart();
    ch.data.labels=Object.keys(summary);
    ch.data.datasets[0].data=Object.values(summary);

    ch.update();
}

close.addEventListener("click",()=>{
    outer1.classList.remove("hide");
    outer2.classList.add("hide");
    reset();
})

function reset(){
        amount.value = "";
        type.value = "";
        cat.value = "";
        date.value = "";
}