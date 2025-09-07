// src/abrigo-animais.js
class AbrigoAnimais {
  ANIMAIS_DISPONIVEIS = {
    'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
    'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
    'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
    'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
  };

  podeAdotar(brinquedosPessoa, animal, adocoesAnteriores) {
    if (animal.nome === 'Loco') {
      const temCompanhia = adocoesAnteriores > 0;
      const temTodosBrinquedos = animal.brinquedos.every(b => brinquedosPessoa.includes(b));
      return temCompanhia && temTodosBrinquedos;
    }

    let indiceBrinquedoAnimal = 0;
    for (const brinquedoPessoa of brinquedosPessoa) {
      if (brinquedoPessoa === animal.brinquedos[indiceBrinquedoAnimal]) {
        indiceBrinquedoAnimal++;
      }
      if (indiceBrinquedoAnimal === animal.brinquedos.length) {
        return true;
      }
    }
    return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listaBrinquedosPessoa1 = brinquedosPessoa1.split(',');
    const listaBrinquedosPessoa2 = brinquedosPessoa2.split(',');
    const animaisParaConsiderar = ordemAnimais.split(',');

    const nomesAnimaisDisponiveis = Object.keys(this.ANIMAIS_DISPONIVEIS);
    const animaisVistos = new Set();
    for (const nomeAnimal of animaisParaConsiderar) {
      if (!nomesAnimaisDisponiveis.includes(nomeAnimal) || animaisVistos.has(nomeAnimal)) {
        return { erro: 'Animal inválido' };
      }
      animaisVistos.add(nomeAnimal);
    }

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const resultadoFinal = [];

    for (const nomeAnimal of animaisParaConsiderar) {
      const animal = { nome: nomeAnimal, ...this.ANIMAIS_DISPONIVEIS[nomeAnimal] };
      let destino = 'abrigo';
      const pessoa1PodeAdotar = this.podeAdotar(listaBrinquedosPessoa1, animal, adocoesPessoa1);
      const pessoa2PodeAdotar = this.podeAdotar(listaBrinquedosPessoa2, animal, adocoesPessoa2);

      if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
        destino = 'abrigo';
      } else if (pessoa1PodeAdotar && adocoesPessoa1 < 3) {
        destino = 'pessoa 1';
        adocoesPessoa1++;
      } else if (pessoa2PodeAdotar && adocoesPessoa2 < 3) {
        destino = 'pessoa 2';
        adocoesPessoa2++;
      }

      resultadoFinal.push(`${nomeAnimal} - ${destino}`);
    }

    resultadoFinal.sort();
    return { lista: resultadoFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };