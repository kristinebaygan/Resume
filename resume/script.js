function copyEmail(){

const email="20230028478@my.xu.edu.ph";

navigator.clipboard.writeText(email);

alert("Email copied!");

}

// Typing animation
const nameElement = document.getElementById('name');
const text = "Hi I'm Kristine!";
let index = 0;

function typeWriter() {
  if (index < text.length) {
    nameElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 100);
  }
}

typeWriter();