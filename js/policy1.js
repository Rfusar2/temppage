const COMPANY_PIVA = "CHE-250.129.306"
const COMPANY_NAME = "Nemesis Solutions AG"
const COMPANY_PHONE = "+39 334 58 33 917"

class PolicyPage {
    constructor(){
        const page= SELECT.one("#page")
        page.classList.add("policy")
        document.body.classList.add("policy")
        page.innerHTML=""
        this.obj_send = {
            dpa: false,
            policy: false,
            gdpr: false,
            em: false,
        }

        this.status_container = new Container().id("status-policy-dpa").class(["ko"]).obj
        this.status_icon = new TAG_HTML("i").id("icon-status").class(["fa-solid", "fa-circle-xmark"]).obj
        this.status_text = new TAG_HTML("span").id("text-status").props({textContent: "NON LETTO"}).obj
        this.dpa = this.setStatusDPA()

        this.checkboxies = []
        this.card_main = new Main().id("#main-card-policy").obj
        this.textarea = new Main().id("container-item-section").obj

        this.card = this.initCard()
        
        this.card_main.append(this.setContent(DATA_2))
        this.card_main.append(this.dpa)

        const policy_container = new Section().id("container-policy-section").obj
        this.getGDPR(policy_container)
        this.card_main.append(policy_container)

        this.btn_send = new Button().id("send-policy").class(["btn", "btn-success", "disabled"]).props({textContent: "Accetto"}).obj
        this.card.append(this.btn_send)

        page.append(this.card)

        //*EVENTS
        for(const b of this.checkboxies){
            //console.log(b)
            b.addEventListener("click", ()=>{
                this.obj_send[b.name] = b.checked
                this.check()
            })
        }
        this.textarea.addEventListener("scroll", ()=>{
            if(this.textarea.scrollTop > this.textarea.scrollHeight-230){
                this.status_container.classList = ""
                this.obj_send.dpa = true
                this.status_container.classList.add("ok")
                this.status_text.textContent = "LETTO"
                this.status_icon.classList = ""
                this.status_icon.classList.add("fa-solid", "fa-circle-check")
                this.check()
            }
        })

        this.btn_send.addEventListener("click", ()=>{
            //TODO CALL
        })
        
    }

    check(){
        console.log(this.obj_send)
        const obj = Object.fromEntries( Object.entries(this.obj_send).filter(([k, v])=> k!=="em") )

        if(Object.values(obj).filter( v => !v ).length==0) {
            this.btn_send.classList.remove("disabled")
            this.btn_send.classList.add("active")
        }
        else{
            this.btn_send.classList.remove("active")
            this.btn_send.classList.add("disabled")
        }
    }

    setStatusDPA(){
        const section = new Section().id("section-status-policy-dpa").obj
        //const icon = new TAG_HTML("i").class(["fa-solid", "fa-circle-check"]).style({color: "green"}).obj
        this.status_container.append(this.status_icon, this.status_text)
        section.append(this.status_container)
        return section
    }

    initCard(){
        const card = new Container().id("card-policy").obj
        const header = new Header().id("header-card-policy").obj
        const text = new Title().props({textContent: "Data Processing Agreement (DPA)"}).class(["title-section"]).obj
        header.append(text)
        card.append(header, this.card_main)

        return card
    }

    setContent(data, id){
        const container = new Container().class(["section"]).obj
        const c_check = new Container().id(id).obj

        for(const d of data){ this.textarea.append(this.createSection(d)) }
        c_check.append(this.textarea)
        container.append(c_check)
        return container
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
            {text: "Dichiaro di aver letto l’Informativa Privacy e acconsento al trattamento dei miei dati personali per la creazione e gestione dell’account, nonché per l’utilizzo dei servizi offerti, inclusa l’elaborazione automatizzata dei documenti tramite sistemi di intelligenza artificiale ai fini della creazione e gestione dei lead nel CRM.", need:true, link:"iubenda", name:"policy"},
            {text: "Dichiaro di essere autorizzato al trattamento dei dati personali dei clienti che caricherò nel sistema e di aver raccolto il loro consenso, ove richiesto, in conformità al Regolamento (UE) 2016/679 (GDPR).", need:true, name:"gdpr"},
            {text: "Acconsento ai termini e alle condizione di LYNEXA.", need:true, link:"tc", name:"tc"},
            {text: "Acconsento a ricevere comunicazioni commerciali e promozionali via email.", need:false, name:"em"},
        ]
        const createPolicy = (data)=>{
            let link = undefined
            const row = new Container("div").class(["box"]).obj
            parent.append(row)
            const container = new Container().obj
            const input = new TAG_HTML("input").props({type: "checkbox", name: data.name}).obj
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
        for(const d of data){createPolicy(d)}
    }

}

