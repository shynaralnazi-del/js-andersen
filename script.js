const candidateName = "Shynar";      
const prepDays = 2;                  
const isReady = true;                
let interviewDate;                   
const previousOffer = null;          

console.log("Типы:", typeof candidateName, typeof prepDays, typeof previousOffer);
const skills = [
  { name: "HTML/CSS", level: "confident", score: 85 },
  { name: "Git", level: "basic", score: 70 },
  { name: "JavaScript", level: "learning", score: 65 },
  { name: "AJAX", level: "learning", score: 60 }
];
const strongSkills = skills.filter(item => item.score >= 70);
const skillTitles = skills.map(item => '${item.name} (${item.score}%)');
console.log("Уверенные навыки (filter):", strongSkills);
console.log("Список для резюме (map):", skillTitles);