import {quadrado ,triangulo , porcentagem} from "../calculadora/novasoperacoes"

test("Testar a função quadrado", ()=>{
    // expectativa de retorno 
    let resultado = quadrado(3)
    expect(resultado).toBe(9)
} )

test("Testar a função triangulo", ()=>{
    // expectativa de retorno 
    let resultado = triangulo(4, 5)
    expect(resultado).toBe(10)
} )

test("Testar a função porcentagem", ()=>{
    // expectativa de retorno 
    let resultado = porcentagem(500)
    expect(resultado).toBe(50)
} )