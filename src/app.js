import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = () => {
  document.querySelector(".card").classList.add(generadorSimbolosRandom());
   document.querySelector(".card").innerHTML = generadorNumerosRandom();

};

let generadorNumerosRandom =() => {
  let numeros = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  let indexNumeros = Math.floor(Math.random() * numeros.length);
  return numeros[indexNumeros];
};

let generadorSimbolosRandom = () => {
  let simblos = ["diamont","spade","heart","club"];
  let indexSimbolos = Math.floor(Math.random() * simblos.length);
  return simblos[indexSimbolos];
};