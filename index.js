const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.querySelector("#user").value;
  const password = document.querySelector("#password").value;
  const statusP = document.querySelector("#log-in-status");

  if (password === "password" && username === "user") {
    statusP.textContent = "tou are indeed the user";
    statusP.style.color = "green";
  } else {
    statusP.style.color = "red";
    statusP.textContent = "who are you???";
  }
});

const listLength = document.querySelector("#list-length");
const list = document.querySelector(".list");

listLength.addEventListener("change", (e) => {
  let listSize = e.target.value;

  if (listSize > 0 && listSize < 6) {
    list.innerHTML = "";
    for (let i = 1; i <= listSize; i++) {
      const li = document.createElement("li");

      li.textContent = i;
      list.appendChild(li);
    }
  }
});

const sectionDivs = document.querySelector("#container-divs");

for (let i = 0; i < 20; i++) {
  const div = document.createElement("div");
  div.id = `challenge-${i}`;
  sectionDivs.appendChild(div);
  div.textContent = i;
}

const div1 = document.querySelector("#challenge-0");
const div2 = document.querySelector("#challenge-1");
const div3 = document.querySelector("#challenge-2");
const div4 = document.querySelector("#challenge-3");
const div5 = document.querySelector("#challenge-4");
const div6 = document.querySelector("#challenge-5");
const div7 = document.querySelector("#challenge-6");

div1.addEventListener("load", function () {
  div1.style.background = "red";
});

div2.addEventListener("click", function () {
  div2.style.background = "green";
});

div3.addEventListener("click", function () {
  const divs = document.querySelectorAll("div");

  divs.forEach((element) => {
    element.style.background = "red";
  });
});

div4.addEventListener("click", function () {
  div4.textContent = "i changed content";
});

div5.textContent = 0;

div5.addEventListener("click", function () {
  div5.textContent = Number(div5.textContent) + 1;
});



// challlenge 6
const input = document.createElement("input");
const valP = document.createElement("p");
div6.appendChild(input);
div6.appendChild(valP);
input.addEventListener("change", () => {
  valP.textContent = input.value;
});


// challenge-7

const form7 = document.createElement("form")
const input7 = document.createElement("input")
const secondInput7 = document.createElement("input")
const button7 = document.createElement("button")
button7.type = "submit"
button7.textContent = "submit"

div7.appendChild(form7)
form7.appendChild(input7)
form7.appendChild(secondInput7)
form7.appendChild(button7)

form7.addEventListener("submit", function(e) {
  e.preventDefault()
  if(input7.value.trim() !== "" && secondInput7.value.trim() !== ""){
    alert("that input is indeed not empty!!!!")
  }

  input7.value = ""
  secondInput7.value = ""
})

