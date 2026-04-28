class Popup {
    constructor(text, status){
        const SFONDO = SELECT.one("#page.policy")
        const popup = new Main().id("popup").obj
        
        console.log(status.toLowerCase())
        const span = new TAG_HTML("span").id(`popup-messsage-${status.toLowerCase()}`).obj
        span.textContent = text
        popup.append(span)

        SFONDO.prepend(popup)

        setTimeout(()=>{ popup.remove() }, 5000)
    }
}

class TermsAndConditions {
    constructor(){
        this.screen = new Container().class(["screen-t-c"]).obj
        document.body.prepend(this.screen)

        this.container = new Container().class(["container-t-c"]).obj
        this.screen.append(this.container)

        this.header = new Header().id("header-tc").obj
        this.btn_close = new Button().class(["btn-close"]).props({textContent: "X"}).obj
        const title = new Title().props({textContent: "Termini e Condizioni"}).obj
        this.header.append(this.btn_close, title)
        this.main = new Main().obj
        this.container.append(this.header, this.main)
        this.btn_close.addEventListener("click", ()=>this.screen.remove())

        this.setContent(DATA_1)
    }

    setContent(data){
        console.log(data)
        const container = new Container().class(["section"]).obj
        const c_check = new Container().obj
        const main = new Main().obj

        for(const d of data){ main.append(this.createSection(d)) }
        c_check.append(main)
        container.append(c_check)
        this.main.append(container)
    }
    
    createSection(d){
        let text = undefined
        let list = undefined
        const container = new Container().class(["section-policy"]).obj
        const title = new TAG_HTML("h2").props({textContent: d.title}).obj
        container.append(title)
        if(d.text) {
            text = new TAG_HTML("p").props({textContent:d.text}).obj
            container.append(text)
        }
        if(d.list) {
            list = new TAG_HTML("ul").obj
            if(d.list.length>0){
                for(const text of d.list[0]){
                    const li = new TAG_HTML("li").props({textContent: text}).obj
                    list.append(li)
                }
                container.append(list)
            }
        }
        return container
    }
}
