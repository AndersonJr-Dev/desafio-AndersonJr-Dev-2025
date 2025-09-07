// src/abrigo-animais.test.js
import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');
      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });
  test('Deve permitir a adoção do Loco se a pessoa já tiver outro animal', () => {
    // Cenário: Pessoa 1 tem os brinquedos do Rex e do Loco.
    // Rex é considerado primeiro, então Loco terá companhia.
    const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA,SKATE', 
    '', 
    'Rex,Loco'
    );
    // O resultado deve ser ordenado alfabeticamente
    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
});

test('NÃO deve permitir a adoção do Loco se for o primeiro animal', () => {
    // Cenário: Pessoa 1 tenta adotar o Loco sem ter outros animais.
    const resultado = new AbrigoAnimais().encontraPessoas(
    'SKATE,RATO', 
    '', 
    'Loco'
    );
    expect(resultado.lista[0]).toBe('Loco - abrigo');
});

});

