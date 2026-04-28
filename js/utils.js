"use strict";
//IUBENDA
(function (w,d) {var loader = function () {var s = d.createElement("script"), tag = d.getElementsByTagName("script")[0]; s.src="https://cdn.iubenda.com/iubenda.js"; tag.parentNode.insertBefore(s,tag);}; if(w.addEventListener){w.addEventListener("load", loader, false);}else if(w.attachEvent){w.attachEvent("onload", loader);}else{w.onload = loader;}})(window, document);



class TAG_HTML {
    constructor(tag) {
        this.obj = document.createElement(tag);
    }
    id(id) { this.obj.id = id; return this; }
    class(classes) { this.obj.classList.add(...classes); return this; }
    props(props) { Object.assign(this.obj, props); return this; }
    style(styles) { Object.assign(this.obj.style, styles); return this; }
    attr(attr) { Object.assign(this.obj.dataset, attr); return this; }
    event(type, func) { this.obj.addEventListener(type, func); return this; }
}

class IubendaPrivacy{
    constructor(){
        this.obj = new TAG_HTML("a").class(["iubenda-black","no-brand","iubenda-noiframe","iubenda-embed"]).props({href:"https://www.iubenda.com/privacy-policy/59936397", title: "Privacy Policy ", textContent: "Privacy Policy"}).style({marginLeft: "10px"}).obj
    }
}

class Section extends TAG_HTML {
    constructor() { super("section"); }
}
class Container extends TAG_HTML {
    constructor() { super("div"); }
}
class Button extends TAG_HTML {
    constructor() { super("button"); }
}
class Span extends TAG_HTML {
    constructor() { super("span"); }
}
class Title extends TAG_HTML {
    constructor() { super("h1"); }
}

class Main extends TAG_HTML {
    constructor() { super("main"); }
}
class Header extends TAG_HTML {
    constructor() { super("header"); }
}
class Footer extends TAG_HTML {
    constructor() { super("footer"); }
}

class SELECT {
    static one(e) { return document.querySelector(e); }
    static all(e) { return Array.from(document.querySelectorAll(e)); }
}
SELECT.style = (v) => window.getComputedStyle(document.documentElement).getPropertyValue(v).trim();
