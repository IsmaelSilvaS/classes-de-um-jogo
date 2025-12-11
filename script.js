class Heroi{
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar(){
        let ataque = ""
        
        if(this.tipo === "mago"){
            ataque = "magia"
        }else if(this.tipo === "guerreiro"){
            ataque = "espada"
        }else if(this.tipo === "monge"){
            ataque = "artes marciais"
        }else if(this.tipo === "ninja"){
            ataque = "shuriken"
        }
        let mensagem = `O ${this.tipo} atacou usando ${ataque}`

        return mensagem
    }
}

function cadastrarHeroiEAtacar(){
    
    let nome = document.querySelector("#nome").value;
    let idade = document.querySelector("#idade").value;
    let tipo = document.querySelector("#tipo").value;
    let resultado = document.querySelector("#resultado")

    let heroiInformacoes = {
        "nome": nome,
        "idade": idade,
        "tipo": tipo
    }

    let heroi = new Heroi(heroiInformacoes.nome, heroiInformacoes.idade, heroiInformacoes.tipo,)

    console.log(heroi)
    resultado.innerText = heroi.atacar()

}



