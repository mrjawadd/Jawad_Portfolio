
// EDIT THESE
const EMAIL = "jawadkhoso575@gmail.com";
const FORM_KEY = "";   // free access key from web3forms.com
const $ = s => document.querySelector(s);
const tags = a => `<ul class="tags">${a.map(t=>`<li>${t}</li>`).join("")}</ul>`;

const skills = {
"Programming and development":"Python,Java,C,PHP,HTML5,CSS3,JavaScript,SQL,Flask,Bootstrap,WordPress",
"AI and machine learning":"Machine Learning,Computer Vision,OpenCV,Hand Gesture Recognition,Data Analysis,AI Chatbot Development,LLMs",
"Tools and technologies":"Git,GitHub,VS Code,Jupyter Notebook,MySQL,XAMPP,Python Libraries,MS Office,Figma,UI/UX Design,Software Testing,API Integration",
"Professional skills":"Problem Solving,Teamwork,Time Management,Technical Communication,Adaptability,Quick Learning"
};

$("#skillList").innerHTML = Object.entries(skills).map(([k,v])=>`<article><h3>${k}</h3>${tags(v.split(","))}</article>`).join("");

// name, mark, categories, description, tech, GitHub URL, live demo URL
const P="Python Development", AI="AI & Machine Learning", W="Web Development", CV="Computer Vision", G="https://github.com/mrjawadd/";

const projects = [
["University of Sindh Prospectus Assistant: Sassi","RAG",[P,AI,W],"Chatbot that answers questions from the official university prospectus using retrieval-augmented generation.","Python,Flask,LangChain,FAISS,Groq LLM,HTML,CSS,JavaScript",G+"usindh-admissions-assistant"],
["CSV Data Analyzer","CSV",[P,W],"Upload CSV files, get statistical summaries and visualize the data.","Python,Flask,Pandas,Plotly,HTML,CSS",G+"CSV-Data-Analyzer-Web-App"],
["Hand Gesture Drag & Drop","CV",[P,CV],"Move objects on screen using hand gestures.","Python,OpenCV,CVZone"],
["Student Management System","SMS",[P],"Manages and organizes student records.","Python,Database Management"],
["Breast Cancer Detection","ML",[P,AI],"Predicts breast cancer using classification techniques.","Python,Scikit-learn"],
["Flask CRUD Application","CRUD",[P,W],"Create, read, update and delete records in a web app.","Python,Flask,SQL,HTML,CSS"]
];

// Project wallpapers
const projectImages = {
  RAG: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=85",
  CSV: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85",
  CV: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=85",
  SMS: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=85",
    ML: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85",
  CRUD: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
  BOT: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&q=85",
  // BOT: "https://images.unsplash.com/photo-1531746790029-8f3b0b0b0b0b?w=900&q=85",
  PF: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&q=85",
  LMS: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=85",
  TF: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&q=85",
  WX: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=900&q=85",
  FX: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=900&q=85",
  CALC: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=85"
};

function show(f){
  $("#projectList").innerHTML = projects
    .filter(p=>f==="All Projects"||p[2].includes(f))
    .map(([n,m,,d,t,g,l])=>
      `<article class="project-card">
        <div class="art">
          <img
            src="${projectImages[m] || projectImages.CRUD}"
            alt="${n} project wallpaper"
            loading="lazy"
            onerror="this.style.display='none'"
          >
          
        </div>
        <div class="project-content">
          <h3>${n}</h3>
          <p>${d}</p>
          ${tags(t.split(","))}
          <p class="row project-links">
            ${g?`<a href="${g}" target="_blank" rel="noopener">Source code ↗</a>`:""}
            ${l?`<a href="${l}" target="_blank" rel="noopener">Live demo ↗</a>`:""}
          </p>
        </div>
      </article>`
    ).join("");

  document.querySelectorAll("#filters button").forEach(b=>
    b.setAttribute("aria-pressed",b.textContent===f)
  );
}

["All Projects",P,AI,W,CV].forEach(f=>{
  const b=document.createElement("button");
  b.textContent=f;
  b.onclick=()=>show(f);
  $("#filters").append(b);
});

show("All Projects");

const links=[
  ["GitHub","https://github.com/mrjawadd"],
  ["LinkedIn","https://www.linkedin.com/in/jawad-khoso-29961b296/"],
  ["Portfolio","https://mrjawadd.github.io/Jawad_Portfolio/"]
];

if(EMAIL) links.push(["Email","mailto:"+EMAIL]);

document.querySelectorAll(".social").forEach(e=>
  e.innerHTML=links.map(([n,u])=>`<a href="${u}" rel="noopener">${n}</a>`).join("")
);

// Hide the resume button until resume.pdf is uploaded
if(location.protocol.startsWith("http"))
  fetch("resume.pdf",{method:"HEAD"})
    .then(r=>{$("#resume").hidden=!r.ok})
    .catch(()=>{});

const theme=t=>{
  document.documentElement.dataset.theme=t;
  $("#theme").textContent=t==="dark"?"Light mode":"Dark mode";
  try{localStorage.setItem("theme",t)}catch{}
};

let saved;
try{saved=localStorage.getItem("theme")}catch{}

theme(saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));

$("#theme").onclick=()=>theme(
  document.documentElement.dataset.theme==="dark"?"light":"dark"
);

const menu=open=>{
  $("#nav").classList.toggle("open",open);
  $("#menu").setAttribute("aria-expanded",open);
};

$("#menu").onclick=()=>menu(!$("#nav").classList.contains("open"));
$("#nav").onclick=()=>menu(false);
$("#year").textContent=new Date().getFullYear();

const roles=[
  "Software Developer",
  "Python Developer",
  "AI & Machine Learning Enthusiast",
  "Computer Vision Developer"
];

if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  let r=0,n=0,d=1;
  (function type(){
    const w=roles[r];
    n+=d;
    $("#typed").textContent=w.slice(0,n);
    let wait=d>0?80:35;

    if(n===w.length){
      d=-1;
      wait=1500;
    }else if(n===0){
      d=1;
      r=(r+1)%roles.length;
    }

    setTimeout(type,wait);
  })();
}

$("#form").onsubmit=async e=>{
  e.preventDefault();
  const f=e.target,s=$("#status");

  if(!FORM_KEY){
    s.textContent="The form isn't set up yet. Please contact me on LinkedIn.";
    return;
  }

  s.textContent="Sending…";

  try{
    const body=new FormData(f);
    body.append("access_key",FORM_KEY);

    const res=await fetch("https://api.web3forms.com/submit",{
      method:"POST",
      body
    });

    if(!(await res.json()).success) throw 0;

    s.textContent="Message sent. Thank you!";
    f.reset();
  }catch{
    s.textContent="Message not sent. Please try again or contact me on LinkedIn.";
  }
};
