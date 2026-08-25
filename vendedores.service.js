let produtos = require("./mockup.vendedores");

const cadastrar = (matricula, nome, salario, comissao) => {
    let vendedor = {
        matricula,
        nome,
        salario,
        comissao
    };

    produtos.push(vendedor);
};

const listar = () => {
    produtos.forEach((vendedor, indice) => {
        console.log(vendedor);
    } );
};

const buscar = (busca) => {
    produtos.forEach( (vendedor) => {
        let temp = JSON.stringify(vendedor).toLowerCase();
        if(temp.includes(busca.toLowerCase())) {
            console.log(produto);
        }
    } );
};

    const buscarPorMatricula = (busca) => {
        produtos.forEach( (vendedor) => {
            let matricula = vendedor.matricula.toLowerCase();

            if(matricula == busca.toLowerCase()) {
                console.log(vendedor);
            }
        } );
    };

     const buscarPorNome = (busca) => {
        produtos.forEach( (vendedor) => {
            let nome = vendedor.nome.toLowerCase();

            if(nome == busca.toLowerCase()) {
                console.log(vendedor);
            }
        } );
    };

const excluirPorMatricula = (matricula) => {
    vendedores.forEach((vendedor, indice) => {
        let matriculaTemp = vendedor.matricula.toLowerCase();

        if(matriculaTemp == matricula.toLowerCase()) {
            vendedor.splice(indice, 1);
        }
    });
}

cadastrar("Matricula", "Nome", "Salario", "Comissao");

listar();