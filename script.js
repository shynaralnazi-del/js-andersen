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
const skillTitles = skills.map(item => `${item.name} (${item.score}%)`);
console.log("Уверенные навыки (filter):", strongSkills);
console.log("Список для резюме (map):", skillTitles);
function Candidate(name, role) {
  this.name = name;
  this.role = role;
}
Candidate.prototype.introduse = function () {
  return `Hi, I'm ${this.name} applying for ${this.role}.`;
};
const intern = new Candidate("Shynar", "JS Intern");
console.log(intern.introduse());
console.log("Прототип совпадает:", Object.getPrototypeOf(intern) === Candidate.prototype);
async function loadPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const posts = await response.json();
    console.log("Первые 3 поста про API:", posts.map(post => post.title));
  } catch (error) {
    console.error("Ошибка запроса:", error.message);
  }
}
loadPosts();