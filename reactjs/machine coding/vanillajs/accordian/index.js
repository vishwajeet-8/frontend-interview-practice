const accordions = [
  {
    id: 1,
    title: "Accordion 1",
    data: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed, explicabo. Explicabo necessitatibus cumque asperiores similique, perspiciatis omnis, deleniti velit magni modi quisquam iure dolor suscipit, at autem earum a illum.",
  },

  {
    id: 2,
    title: "Accordion 2",
    data: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed, explicabo. Explicabo necessitatibus cumque asperiores similique, perspiciatis omnis, deleniti velit magni modi quisquam iure dolor suscipit, at autem earum a illum.",
  },
  {
    id: 3,
    title: "Accordion 3",
    data: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed, explicabo. Explicabo necessitatibus cumque asperiores similique, perspiciatis omnis, deleniti velit magni modi quisquam iure dolor suscipit, at autem earum a illum.",
  },
];

document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector("#accordions");
  accordions.forEach(function (accordion, index) {
    let accordionItem = document.createElement("div");
    accordionItem.classList.add("accordionItem");

    let accordionHeader = document.createElement("div");
    accordionHeader.classList.add("accordionHeader");
    accordionHeader.textContent = `${accordion.title}`;

    let accordionContent = document.createElement("p");
    accordionContent.classList.add("accordionContent");
    accordionContent.textContent = `${accordion.data}`;

    accordionItem.appendChild(accordionHeader);
    accordionItem.appendChild(accordionContent);

    container.appendChild(accordionItem);
    if (index === 0) {
      accordionItem.classList.add("active");
      accordionContent.style.display = "block";
    }
  });

  container.addEventListener("click", function (event) {
    let itemHeader = event.target.closest(".accordionHeader");
    console.log(itemHeader);
    let accordionItem = itemHeader.parentNode;
    let content = accordionItem.querySelector(".accordionContent");

    let isActive = accordionItem.classList.contains(".active");
    document.querySelectorAll(".accordionItem").forEach((item) => {
      item.classList.remove(".active");
      item.querySelector(".accordionContent").style.display = "none";
    });

    if (!isActive) {
      accordionItem.classList.add("active");
      content.style.display = "block";
    }
  });
});
