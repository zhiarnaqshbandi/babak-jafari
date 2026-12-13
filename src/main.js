import './style.css'
import { injectSpeedInsights } from '@vercel/speed-insights/next';
import { inject } from "@vercel/analytics"
injectSpeedInsights()
inject()


const openNav = () => {
    console.log("test")
}
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
const closeNavEl = document.querySelector("[data-action='close-nav'");
hamburger.addEventListener("click", (event) => {
    if (nav.classList.contains("is-open")) {
        nav.classList.remove("is-open")
        nav.classList.add("hidden")
    } else {
        nav.classList.add("is-open")
    }
})
closeNavEl.addEventListener("click", (event) => {
    nav.classList.remove("is-open")
    nav.classList.add("hidden")
})