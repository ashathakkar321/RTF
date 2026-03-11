const API="http://localhost:3000";

/* Load outfits */

async function loadOutfits(){

const res=await fetch(API+"/outfits");
const outfits=await res.json();

const container=document.getElementById("outfits");
if(!container) return;

container.innerHTML="";

outfits.forEach(o=>{

container.innerHTML+=`
<div class="card">
<img src="${o.image}">
<h3>${o.title}</h3>
<p>₹${o.price}/day</p>
<p>Size: ${o.size}</p>
<a href="outfit.html?id=${o._id}">
<button>View Details</button>
</a>
</div>
`;

});

}

loadOutfits();

/* Add outfit */

async function addOutfit(){

const outfit={
title:document.getElementById("title").value,
price:document.getElementById("price").value,
size:document.getElementById("size").value,
category:document.getElementById("category").value,
image:document.getElementById("image").value,
description:document.getElementById("desc").value
};

await fetch(API+"/outfits",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(outfit)
});

alert("Outfit added!");
}

/* Load outfit details */

async function loadDetails(){

const params=new URLSearchParams(window.location.search);
const id=params.get("id");

if(!id) return;

const res=await fetch(API+"/outfits/"+id);
const o=await res.json();

document.getElementById("details").innerHTML=`
<img src="${o.image}">
<h2>${o.title}</h2>
<p>₹${o.price}/day</p>
<p>${o.description}</p>
`;

window.outfitId=id;

}

loadDetails();

/* Rent outfit */

async function rentOutfit(){

const booking={
name:document.getElementById("name").value,
outfitId:window.outfitId,
startDate:document.getElementById("start").value,
endDate:document.getElementById("end").value
};

await fetch(API+"/booking",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(booking)
});

alert("Rental booked!");

}