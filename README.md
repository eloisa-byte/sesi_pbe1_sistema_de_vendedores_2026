# Aula 02 de PBE -  Sistema de vendedores

## Atividades solicitadas:

### 1. Mockup de vendedores
Crie um arquivo mockup.vendedores.js contendo um array com no mínimo 4 vendedores.

Cada vendedor deverá possuir as seguintes informações:

 - matricula
 - nome
 - salario
 - comissao
   
A comissão deverá ser representada por um valor entre 0 e 1, considerando que:

 - 0.10 = 10%
 - 0.15 = 15%
 - 0.20 = 20%
   
O array deverá ser exportado utilizando module.exports.

### 2. Service de vendedores
Crie um arquivo vendedores.service.js que importe o mockup e implemente as seguintes funções:

 - Cadastrar vendedor: receber matrícula, nome, salário e comissão e adicionar um novo vendedor ao array.
 - Listar vendedores: exibir todos os vendedores cadastrados.
 - Buscar: realizar uma busca geral nos dados dos vendedores.
 - Buscar por matrícula: localizar um vendedor utilizando sua matrícula.
 - Buscar por nome: localizar vendedor(es) utilizando o nome.
 - Excluir por matrícula: localizar um vendedor pela matrícula e removê-lo do array.
   
As funções deverão ser testadas no próprio service, demonstrando seu funcionamento.

### 3. Fluxogramas
Além do código, deverão ser elaborados 4 fluxogramas, representando a lógica do sistema:

 - Fluxograma do código completo: representar o fluxo geral da execução do programa.
 - Fluxograma da função excluirPorMatricula.
 - Fluxograma da função buscarPorMatricula.
 - Fluxograma da função buscarPorNome.
   
Os fluxogramas devem representar a lógica e as decisões do algoritmo, e não apenas reproduzir as linhas de código.
