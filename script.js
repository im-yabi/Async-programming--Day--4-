
function getDogImage() {
  fetch("https://dog.ceo/api/breeds/image/random")
    .then(response => response.json())
    .then(data => {
      document.getElementById("dogImage").src = data.message;
    })
    .catch(error => {
      console.error("Error fetching dog image:", error);
    });
}


function getAdvice() {
  fetch("https://api.adviceslip.com/advice")
    .then(response => response.json())
    .then(data => {
      document.getElementById("adviceText").textContent = `"${data.slip.advice}"`;
    })
    .catch(error => {
      console.error("Error fetching advice:", error);
    });
}


function getCatFact() {
  fetch("https://catfact.ninja/fact")
    .then(response => response.json())
    .then(data => {
      document.getElementById("catFact").textContent = data.fact;
    })
    .catch(error => {
      console.error("Error fetching cat fact:", error);
    });
}
