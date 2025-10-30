const minNumber = 1;
const maxNumber = 100;
const answer =
  Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
const maxAttempts = 5;

(loop)(maxAttempts >= 5); {
  let guess = Number(window.prompt("Arva number 1 kuni 100"));
  if (guess === answer) {
    window.alert("Sa vastasid õigesti!");
    break;
  } else if (guess < answer) {
    window.alert("liiga vähe");
  } else if (guess > answer) {
    window.alert("liiga palju");
  }
  maxAttempts--;
  if (maxAttempts === 0) {
    window.alert(`Proovid on otsas, vastus oli ${answer}.`);
  }
}

console.log(answer);



/*(loop)(maxAttempts >= 5) {

    let answer = Number(window.prompt(``));

function guessNumber();

    let insert = window.prompt("Enter your guess between 0 to 100");
if (answer) {
  window.alert()("You answered correctly!");
} else if (!answer) {
  return; //tagasi
}
}*/
