const create = (e)=>document.createElement(e)
const setParam = (e, obj)=>Object.assign(e, obj)
const getVarStyle = (v)=>window.getComputedStyle(document.documentElement).getPropertyValue(v).trim()

const PAGES = [
    [
        {section: 0, label: "OTP", type: "text"},
        {section: 1, label: "Nuova password", type: "password"},
        {section: 2, label: "Conferma password", type: "password"},
    ],
]

class Login {
    constructor(){
        this.user = {
            otp:      {value:null,valid:false},
            password: {value:null,valid:false},
        }
    }
}

class LoginTemplate {
    constructor(){
        this.login = new Login()
        this.CARD = document.querySelector("#user-inputs")
        setParam(this.CARD, {
            method: "POST",
            action: `/${window.location.href.split("/")[3]}/validaEmail`
        })
        this.getHeader()
        this.getRegistrationUser()
        this.getButtonSubmit()

        this.getEvents()
    }

    getHeader(){
        const header = document.querySelector("header")
        const title = create("h1")
        setParam(title, {
            id: "title-card",
            textContent: "Aggiorna Password"
        })
        header.append(title)
        this.header = header
    }

    getRegistrationUser(){
        let buff_section = -1
        this.pag1 = []
        for(const ec of PAGES[0]){
            const isNew = ec.section != buff_section ? true : false
            buff_section = ec.section

            if(isNew) { 
                const section = create("section")
                this.CARD.append(section)
                this.pag1.push(section) 
            }

            this.pag1[ec.section].append(
                this.getInput({
                    label_text:  ec.label, 
                    type:        ec.type
                })
            )
        }
    }

    getInput({label_text, type, regex}){
        const fieldname = label_text.toLowerCase().replaceAll(" ", "")

        const container = create("div")
        container.classList.add("container-input")
        const label = create("label")
        label.textContent = label_text
        
        const input = create("input")
        setParam(input, {type})
        input.setAttribute("label", fieldname)
        container.append(label, input)
        return container
    }

    getButtonSubmit(){
        const container = create("div")
        container.classList.add("container-input")
        
        const btn_submit = create("button")
        setParam(btn_submit, {type:"submit", textContent:"Invia", id:"submit"})
        btn_submit.classList.add("btn")

        document.querySelector("footer").append(btn_submit)
        this.btn_submit = btn_submit
    }

    getEvents(){
        this.btn_submit.addEventListener("click", async (e)=>{
            e.preventDefault()
            await this.createOBJ()
        })
        this.loadRegisterData()
        this.loadValidation()
        this.styleLabel()
    }

    styleLabel(){
        document.querySelectorAll(".container-input").forEach(e => {
            const [label, input] = e.childNodes
            input.addEventListener("focus", ()=>{
                label.style.transform = "scale(.8) translateX(-10%)"
            })
        })
    }

    loadRegisterData(){
        document.querySelectorAll(".container-input").forEach(e=>{
            const [label, input] = e.childNodes
            input.addEventListener("blur", (e)=>{
                const value = e.currentTarget.value
                switch(input.getAttribute("label").toLowerCase()){
                    case "otp": this.login.user.otp.value = value; break
                    case "nuovapassword": this.login.user.password.value = value; break
                }
            })
        })
    }

    loadValidation(){
        const pw = document.querySelector('[label="nuovapassword"]')
        const cpw = document.querySelector('[label="confermapassword"]')

        const color_ko = getVarStyle('--error')
        const color_ok = getVarStyle('--light-blue')

        const set_color = (e_current, regex, forced=false)=>{
                const check = regex.test(e_current.value)
                if(!check && !forced){
                    //new Popup(label.textContent+" non valido", "KO")
                    e_current.style.borderBottom = "1px solid "+color_ko
                }
                else{ e_current.style.borderBottom = "1px solid "+color_ok }
                return check

        }

        cpw.addEventListener("change", ()=>{
            const ok = cpw.value == pw.value
            this.login.user.password.valid = ok
            set_color(pw, / /, ok)
            set_color(cpw, / /, ok)
        })

        document.querySelectorAll(".container-input").forEach(e => {
            const [label, input] = e.childNodes

            //*controllo
            input.addEventListener("blur", (e)=>{
                label.style.transform = "scale(1) translateX(0%)"
                const label_value = e.currentTarget.getAttribute("label").toLowerCase()
                const element = e.currentTarget

                element.value = element.value.trim()

                //* salvataggio nell'oggetto this.login
                switch(label_value){
                    case "nuovapassword":
                    case "confermapassword": {
                        const check = set_color(element, /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!#%*?&]{8,20}$/)
                        if(label_value=="nuovapassword"){ this.login.user.password.valid = check }
                        if(!check){
                            new Popup(
                                "La password deve contenere tra 8 e 20 caratteri, includere almeno una lettera minuscola, "+
                                "una lettera maiuscola, un numero e un carattere speciale tra @$!%*?&#.",
                                "KO"
                            )
                        }
                        break;
                    }
                    case "otp":{
                        const check = set_color(element, /^[0-9]{6}$/)
                        if(label_value=="otp"){ this.login.user.otp.valid = check }
                        break;
                    }
                }
            })
        })
    }

    async createOBJ(){
        this.getStatus()
        if(this.login.user.password.valid){
            //let res = await fetch(this.CARD.action, {
            //    method: this.CARD.method,
            //    headers: {
            //        "Content-Type": "application/json"
            //    },
            //    body: JSON.stringify(this.login)
            //})
            await new Promise(r => setTimeout(r, 3000))
            new PolicyPage()
            //if(res.status == 200){
            //    res = await res.json()
            //    new Popup(res.esito, "OK")
            //}
            //else{
            //    res = await res.json()
            //    new Popup(res.esito, "KO")
            //}

        }

    }

    getStatus(){console.log(this.login)}
}



const R = new LoginTemplate()
