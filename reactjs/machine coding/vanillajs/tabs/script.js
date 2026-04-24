const tabs = [
  {
    id: "Tab1",
    title: "Tab1",
    info: "1 Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, neque.",
  },
  {
    id: "Tab2",
    title: "Tab2",
    info: "2 Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, neque.",
  },
  {
    id: "Tab3",
    title: "Tab3",
    info: "3 Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, neque.",
  },
];
document.addEventListener("DOMContentLoaded", function () {
  let activeTab = tabs[0].id;

  let tabContainer = document.getElementById("tabContainer");
  let tabContentContainer = document.getElementById("tabContentContainer");

  tabs.forEach((tab) => {
    let tabLinks = document.createElement("button");
    let tabContent = document.createElement("div");

    tabLinks.setAttribute("tabData", tab.id);
    tabLinks.classList.add("tabLinks");
    tabLinks.innerText = tab.title;
    tabContainer.appendChild(tabLinks);

    tabContent.id = tab.id;
    tabContent.classList.add("tabContent");
    tabContent.innerText = tab.info;
    tabContentContainer.appendChild(tabContent);
  });

  tabContainer.addEventListener("click", function (e) {
    if (e.target.matches(".tabLinks")) {
      let tabId = e.target.getAttribute("tabData")
      openTab(tabId);
    }
  });

  function openTab(tabId) {
    
  }
});
