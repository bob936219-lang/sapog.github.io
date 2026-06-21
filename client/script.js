const keywordInput=document.getElementById("keyword");
const urlList=document.getElementById("urlList");
const savedList=document.getElementById("savedList");
const status=document.getElementById("status");
const content=document.getElementById("content");

loadSaved();

document.getElementById("searchBtn").onclick=async()=>{
try{
const response=await fetch(`http://localhost:3000/urls/${keywordInput.value}`);
const urls=await response.json();

urlList.innerHTML="";

urls.forEach(url=>{
const option=document.createElement("option");
option.value=url;
option.textContent=url;
urlList.append(option);
});

}catch(e){
alert(e.message);
}
};

document.getElementById("downloadBtn").onclick=async()=>{
const response=await fetch(
`http://localhost:3000/download?url=${encodeURIComponent(urlList.value)}`
);

const data=await response.json();

status.innerHTML=`Размер: ${data.size}`;

localStorage.setItem(urlList.value,data.content);

loadSaved();
};

function loadSaved(){
savedList.innerHTML="";

for(let i=0;i<localStorage.length;i++){
const key=localStorage.key(i);

const option=document.createElement("option");
option.value=key;
option.textContent=key;

savedList.append(option);
}
}

document.getElementById("showBtn").onclick=()=>{
content.textContent=localStorage.getItem(savedList.value);
};