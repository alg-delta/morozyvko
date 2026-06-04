//Таби
let tabs = document.querySelectorAll(".tab");
let cards = document.querySelectorAll(".card");
console.log(tabs);
console.log(cards);

for (let tab of tabs) {
  tab.addEventListener("click", kartofan);
}

function kartofan(event) {
  for (let tab of tabs) {
    tab.classList.remove("tabs-active");
  }

  event.target.classList.add("tabs-active");

  let filter = event.target.getAttribute("data-target");
  console.log(filter);

  for (let card of cards) {
    let filterCard = card.getAttribute("data-id");
    if (filter === filterCard) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}

for (let card of cards) {
  let filterCard = card.getAttribute("data-id");
  if ("centre" === filterCard) {
    card.style.display = "block";
  } else {
    card.style.display = "none";
  }
}
