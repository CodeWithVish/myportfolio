
emailjs.init("A12n2g1ETqaFNPPJS"); 


function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}


function openGitHub(){
  window.open("https://github.com/CodeWithVish", "_blank");
}


const msg = document.getElementById("message");
const count = document.getElementById("count");
msg.addEventListener("input", ()=>{
  let w = msg.value.trim().split(/\s+/).filter(a=>a);
  if(w.length>200){msg.value=w.slice(0,200).join(" "); w=msg.value.split(/\s+/);}
  count.innerText = w.length + " / 200 words";
});


const form = document.getElementById("contactForm");
form.addEventListener("submit", e=>{
  e.preventDefault();
  emailjs.send("service_17h74fw","template_jqbnpgv",{
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("message").value
  }).then(()=>{
    alert("Message sent!");
    form.reset();
    count.innerText="0 / 200 words";
  }).catch(err=>{
    alert("Error sending message: "+err);
  });
});
