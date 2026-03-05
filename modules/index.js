class Cliente{
    #cpf;
    constructor(nome, cpf, endereco){
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefone = new Set();
    }

    get mostrarCpf(){
        return this.#cpf;
    }   

    nomeUpper(){
        return this.nome.toUpperCase();
    }

    nomeLower(){
        return this.nome.toLowerCase();
    }
}

class Telefone{
    constructor(numero, ddd){
        this.numero = numero;
        this.ddd = ddd;
    }
}

class Endereco{
    constructor(rua, numero, cidade, estado){
        this.rua = rua;
        this.numero = numero;
        this.cidade = cidade;
        this.estado = estado;
    }

    estadoUpper() {
        return this.estado.toUpperCase()
    }
    estadoLower() {
        return this.estado.toLowerCase()
    }
    cidadeUpper() {
        return this.cidade.toUpperCase()
    }
    cidadeLower() {
        return this.cidade.toLowerCase()
    }
    ruaUpper() {
        return this.rua.toUpperCase()
    }
    ruaLower() {
        return this.rua.toLowerCase()
    }
}

class Empresa{
    #cnpj;
    constructor(razãoSocial, nomeFantasia, cnpj, endereco){
        this.razãoSocial = razãoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.telefone = new Set();
        this.clientes = new Set();
    }

    get mostrarCnpj(){
        return this.#cnpj;
    }

    nomeFantasiaUpper() {
        return this.nomeFantasia.toUpperCase()
    }
    nomeFantasiaLower() {
        return this.nomeFantasia.toLowerCase()
    }
    razaoSocialUpper() {
        return this.razaoSocial.toUpperCase()
    }
    razaoSocialLower() {
        return this.razaoSocial.toLowerCase()
    }

    detalhes(){
        let detalhes = "Razão Social: " + this.razaoSocial + "\nNome Fantasia: " + this.nomeFantasia + "\n-----------------------------------"
        for (let c of this.clientes) {
            detalhes += "\n\nNome: " + c.nome + "\nEstado: " + c.endereco.estado + " cidade: " + c.endereco.cidade + " número: " + c.endereco.numero
            for (let t of c.telefone) {
                detalhes += "\nddd: " + t.ddd + " número: " + t.numero
            }
        }
        return detalhes
    }
}

export {Cliente, Telefone, Endereco, Empresa}