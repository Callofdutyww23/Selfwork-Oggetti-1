const persona = {
    nome: "Robert",
    cognome: "Hosu",
    eta: 23,

    presentati: function() {
        return `Ciao, sono ${this.nome} ${this.cognome} ed ho ${this.eta} anni`;
    }
};

console.log(persona.presentati());