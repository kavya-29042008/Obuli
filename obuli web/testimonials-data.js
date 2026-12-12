const TESTIMONIALS=[
{
  name:"Trilok Koushik",
  city:"Kolkata",
  state:"West Bengal",
  text:"Obuli sir explained all the LIC policy details very clearly and helped me choose the right plan for my family. Excellent service!",   // <<< WRITE TRILOK KOUSHIK'S COMMENT BETWEEN THE QUOTES
},
{
  name:"Ganapathy",
  city:"Bangalore",
  state:"Karnataka",
  text:"Obuli sir helped us understand the importance of planning for our child's higher education. His explanation of future education costs and insurance protection helped us make an informed decision.",
},
{
  name:"Prabodh Prusty",
  city:"Kalpakkam",
  state:"Tamil Nadu",
  text:"Very friendly and professional service. Obuli sir guided me through the entire policy process and cleared all my doubts patiently.",   // <<< WRITE PRABODH PRUSTY'S COMMENT BETWEEN THE QUOTES
},
{
  name:"Maju Mohan",
  city:"Pathanamthitta",
  state:"Kerala",
  text:"Obuli sir explained the importance of protecting our family's financial future. We appreciate his personal attention and continued follow-up and support.",
},
{
  name:"Hemavathi",
  city:"Chennai",
  state:"Tamil Nadu",
  text:"I am extremely happy with Obuli sir's service. The policy benefits were explained in detail, and the process was very smooth.",   // <<< WRITE HEMAVATHI'S COMMENT BETWEEN THE QUOTES
},
{
  name:"Narmada Balaji",
  city:"Cuddalore",
  state:"Tamil Nadu",
  text:"A trustworthy LIC agent who genuinely cares about customers. Obuli sir provides timely updates and excellent support.",   // <<< WRITE NARMADA BALAJI'S COMMENT BETWEEN THE QUOTES
},
{
  name:"Suresh Kumar",
  city:"Avinashi",
  state:"Tamil Nadu",
  text:"Thank you, Obuli sir, for helping me secure my family's future. Your guidance and customer support are truly appreciated!",   // <<< WRITE SURESH KUMAR'S COMMENT BETWEEN THE QUOTES
}
];
const wt=TESTIMONIALS.filter(a=>a.text),nt=TESTIMONIALS.filter(a=>!a.text);
document.getElementById("tm").innerHTML=wt.map(a=>`<div class="c tq"><p class="qt">“${a.text}”</p><h3>${a.name}</h3><p>📍 ${a.city?a.city+", ":""}${a.state}</p></div>`).join("")