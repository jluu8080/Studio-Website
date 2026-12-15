import "./sass/styles.scss";
import { loadPage } from "./model/model";


function changeRoute()
{
  const pageID = window.location.hash.replace("#", "") || "home";
  document.body.className = pageID;
  loadPage(pageID);
    
}

function initApp()
{
  changeRoute();
  window.addEventListener("hashchange", changeRoute);
}

// initApp();
