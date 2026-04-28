const COMPANY_PIVA = "CHE-250.129.306"
const COMPANY_NAME = "Nemesis Solutions AG"
const COMPANY_PHONE = "+39 334 58 33 917"

class PolicyPage {
    constructor(){
        const page= SELECT.one("#page")
        page.classList.add("policy")
        document.body.classList.add("policy")
        page.innerHTML=""
        this.checkboxies = []

        this.container = new Container().id("container-page-policy").obj
        page.append(this.container)
        this.main = new Main().id("main-page-policy").obj

        this.footer = new Footer().id("footer-page-policy").obj
        this.setFooter()

        const container_check = new Container().class(["section"]).obj
        const c_check = new Container().id("checks-container").obj

        this.container.append(this.main, this.footer)

        this.setContent(DATA_2, "Data Processing Agreement (DPA)", "dpa")

        const btn_cont = new Container().class(["container-btn-accept"]).obj
        const btn_accept = new Button().props({ textContent: "Accetto" }).obj

        this.result = new TAG_HTML("span").id("result-accept").obj
        btn_cont.append(btn_accept, this.result)
        this.main.append(btn_cont)

        this.getGDPR(c_check)
        container_check.append(c_check)
        this.main.append(container_check)

        btn_accept.addEventListener("click", ()=>{
            const correct = this.checkboxies[0].checked && this.checkboxies[1].checked && this.checkboxies[2].checked
            this.result.textContent = ""
            if(!this.checkboxies[0].checked){
                this.result.textContent += "Devi accettare l'informativa Privacy"
            }
            if(!this.checkboxies[1].checked){
                this.result.textContent += ", Devi accettare trattamento dei dati personali"
            }
            if(!this.checkboxies[2].checked){
                this.result.textContent += ", Devi accettare i termini e le condizioni"
            }

            if(correct){
                btn_accept.textContent = "Accettato"
                btn_accept.style.opacity = "0.5"
                btn_accept.style.pointerEvents = "none"
            }
        })



    }

    setFooter(){
        this.footer.append(...[COMPANY_PIVA, COMPANY_NAME, COMPANY_PHONE]
            .map(e=>{
                const container = new Container().obj
                container.append(
                    new TAG_HTML("span").props({textContent: e}).obj
                )
                return container
        }))
    }

    setContent(data, title, id){
        const container = new Container().class(["section"]).obj
        const c_check = new Container().id(id).obj
        const header = new Header().obj
        const main = new Main().id("policy-main-section").obj
        const text = new Title().props({textContent: title}).class(["title-section"]).obj
        header.append(text)


        for(const d of data){ main.append(this.createSection(d)) }
        c_check.append(header, main)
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

    getGDPR(parent){
        const data = [
            {text: "Dichiaro di aver letto l’Informativa Privacy e acconsento al trattamento dei miei dati personali per la creazione e gestione dell’account, nonché per l’utilizzo dei servizi offerti, inclusa l’elaborazione automatizzata dei documenti tramite sistemi di intelligenza artificiale ai fini della creazione e gestione dei lead nel CRM.", need:true, link:"iubenda"},
            {text: "Dichiaro di essere autorizzato al trattamento dei dati personali dei clienti che caricherò nel sistema e di aver raccolto il loro consenso, ove richiesto, in conformità al Regolamento (UE) 2016/679 (GDPR).", need:true},
            {text: "Acconsento ai termini e alle condizione di LYNEXA.", need:true, link:"tc"},
            {text: "Acconsento a ricevere comunicazioni commerciali e promozionali via email.", need:false},
        ]
        const createPolicy = (data)=>{
            let link = undefined
            const row = new Container("div").class(["box"]).obj
            parent.append(row)
            const container = new Container().obj
            const input = new TAG_HTML("input").props({type: "checkbox"}).obj
            const span = new TAG_HTML("span").props({textContent: data.text}).obj
            const b = new TAG_HTML("b").props({textContent: data.need?"*":""}).obj
            this.checkboxies.push(input)
            
            container.append(input, b, span)
            if(data.link){
                if(data.link=="tc"){
                    link = new TAG_HTML("a").class(["btn-tc"]).props({textContent: "Leggi di piu"})
                        .style({padding:"3px 8px", marginLeft: "10px"}).obj

                    container.append(link)
                    link.addEventListener("click", ()=> new TermsAndConditions())
                }
                else{
                    container.append(new IubendaPrivacy().obj)
                }
            }


            row.append(container)
        }
        const policyAI = createPolicy(data[0])
        const gdpr = createPolicy(data[1])
        const email_marketing = createPolicy(data[2])
        const term_cond = createPolicy(data[3])
    }

}

new PolicyPage()
