class AbrigoAnimais {
  constructor() {
    this.animais = {
      'nome': ['Rex', 'Mimi', 'Fofo', 'Zero', 'Bola', 'Bebe', 'Loco'],
      'especie': ['cão', 'gato', 'gato', 'gato', 'cão', 'cão', 'jabuti'],
      'brinquedos': [
        ['RATO', 'BOLA'],
        ['BOLA', 'LASER'],
        ['BOLA', 'RATO', 'LASER'],
        ['RATO', 'BOLA'],
        ['CAIXA', 'NOVELO'],
        ['LASER', 'RATO', 'BOLA'],
        ['SKATE', 'RATO']
      ]
    };
  }
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const resultado = {};
    resultado.lista = [];
    ordemAnimais = ordemAnimais.split(',')
    brinquedosPessoa1 = brinquedosPessoa1.split(',');
    brinquedosPessoa2 = brinquedosPessoa2.split(',');
    let brinquedoIndividuaisP1 = [];
    let brinquedoIndividuaisP2 = [];
    ordemAnimais.map(animal => {
      if (this.animais.nome.includes(animal)) {
        const index = this.animais.nome.indexOf(animal);
        const brinquedosAnimal = this.animais.brinquedos[index];
        let Pessoa1Adequada = true
        let Pessoa2Adequada = true
        brinquedosAnimal.map(brinquedo => {
          if (this.animais.especie[index] === 'gato') {
            if (brinquedosPessoa1.includes(brinquedo) && brinquedoIndividuaisP1.filter(item => item === brinquedo).length < 2) {
              Pessoa1Adequada ? true : false;
              brinquedoIndividuaisP1.push(brinquedo);
            } else { Pessoa1Adequada = false }
            if (brinquedosPessoa2.includes(brinquedo) && brinquedoIndividuaisP2.filter(item => item === brinquedo).length < 2) {
              Pessoa2Adequada ? true : false;
              brinquedoIndividuaisP2.push(brinquedo);
            } else { Pessoa2Adequada = false }
          } else {
            Pessoa1Adequada = Pessoa1Adequada ? brinquedosPessoa1.includes(brinquedo) ? brinquedoIndividuaisP1.filter(item => item === brinquedo).length < 2 ? true : false : false : false;
            Pessoa2Adequada = Pessoa2Adequada ? brinquedosPessoa2.includes(brinquedo) ? brinquedoIndividuaisP2.filter(item => item === brinquedo).length < 2 ? true : false : false : false;
          }
        });
        resultado.lista.push(`${animal} - ${Pessoa1Adequada ? Pessoa2Adequada ? 'abrigo' : 'pessoa 1' : Pessoa2Adequada ? 'pessoa 2' : 'abrigo'}`);

      } else {
        resultado.erro = 'Animal inválido';
        resultado.lista = false;
      }
    })
    if (resultado.lista) resultado.lista.sort();
    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
