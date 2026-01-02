let donors = [];
let id = 0;
function addDonor(){
    let name = document.getElementById("name");
    let age = document.getElementById("age");
    let blood = document.getElementById("blood");
    let phone = document.getElementById("phone");
    let msg = document.getElementById("msg");

    msg.innerHTML = "";
    name.classList.remove("error");
    age.classList.remove("error");
    blood.classList.remove("error");
    phone.classList.remove("error");

    if(name.value=="" || age.value=="" || blood.value=="" || phone.value==""){
        msg.innerHTML = "Fadlan buuxi dhammaan meelaha";
        if(name.value=="") name.classList.add("error");
        if(age.value=="") age.classList.add("error");
        if(blood.value=="") blood.classList.add("error");
        if(phone.value=="") phone.classList.add("error");
        return;
    }
    if(age.value < 18){
    msg.innerHTML = " dhiig bixiyaha waa inuu kaweenaada 18sano";
    age.classList.add("error");
    return;
}

    donors.push({
        id:id++,
        name:name.value,
        age:age.value,
        blood:blood.value,
        phone:phone.value
    });

    name.value="";
    age.value="";
    blood.value="";
    phone.value="";

    showDonors(donors);
    updateStats();
}

function showDonors(list){
    let table = document.getElementById("table");
    table.innerHTML="";
    list.forEach(d=>{
        table.innerHTML+=`
        <tr>
            <td>${d.name}</td>
            <td>${d.age}</td>
            <td>${d.blood}</td>
            <td>${d.phone}</td>
            <td><button onclick="deleteDonor(${d.id})">Tirtir</button></td>
        </tr>`;
    });
}

function deleteDonor(did){
    donors = donors.filter(d=>d.id!==did);
    showDonors(donors);
    updateStats();
}

function searchBlood(){
    let blood = document.getElementById("searchBlood").value;
    let result = document.getElementById("result");

    if(blood==="All"){
        showDonors(donors);
        result.innerHTML="";
        return;
    }

    let filtered = donors.filter(d=>d.blood===blood);
    showDonors(filtered);

    if(filtered.length>0){
        result.innerHTML=" Dhiiggan waa la heli karaa";
        result.className="available";
    }else{
        result.innerHTML=" Dhiiggan lama heli karo";
        result.className="not";
    }
}

function updateStats(){
    document.getElementById("total").innerText = donors.length;
    let groups={};
    donors.forEach(d=>{
        groups[d.blood]=(groups[d.blood]||0)+1;
    });
    let ul=document.getElementById("groupCount");
    ul.innerHTML="";
    for(let g in groups){
        ul.innerHTML+=`<li>${g}: ${groups[g]}</li>`;
    }
}

