import dados from "../models/dados.js";

const { carros } = dados;

const getAllCarros = (req, res) => {
  let resultado = carros;

  res.status(200).json({
    total: getAllCarros.length,
    carros: resultado,
  });
};

const getCarrosById = (req, res) => {
  const id = parseInt(req.params.id);

  const carro = carros.find((c) => c.id === id);

  res.status(200).json({
    total: carro.length,
    carro: carro,
  });
};

const createCarro = (req, res) => {
  const { nome, modelo, ano, cor, qtdeVitorias } = req.body;

  if (!nome || !modelo || !qtdeVitorias) {
    return res.status(400).json({
      sucess: false,
      message: "nome, modelo e a quantidade de vitorias, são obrigatorios",
    });
  }

  const novoCarro = {
    id: carros.length + 1,
    nome: nome,
    modelo: modelo,
    ano: ano,
    cor: cor,
    qtdeVitorias: qtdeVitorias,
  };

  carros.push(novoCarro);

  res.status(201).json({
    sucess: true,
    message: "Carro cadastrado co sucesso",
    carro: novoCarro,
  });
};

const deleteCarro = (req, res) => {
  console.log("Passou por aqui");
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      sucess: false,
      message: "0 ID deve ser valido",
    });
  }

  const carrosParaRemover = carros.find((c) => c.id === id);

  if (!carrosParaRemover) {
    return res.status(404).json({
      sucess: false,
      message: `Carro com o id: ${id} não existe`,
    });
  }

  const carrosFiltrados = carros.filter((carro) => carro.id !== id);

  carros.splice(0, carros.length, ...carrosFiltrados);

  res.status(200).json({
    sucess: true,
    message: `O Carro com o id ${id} foi removido com sucesso`,
  });
};

const updateCarros = (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, modelo, ano, cor, qtdeVitorias } = req.body;
  const idParaEditar = id;

  if (isNaN(idParaEditar)) {
    return res.status(400).json({
      sucess: false,
      message: "O id deve ser um numero valido",
    });
  }

  const carroExiste = carros.find((carro) => carro.id === idParaEditar);
  if (!carroExiste) {
    return res.status(404).json({
      sucess: false,
      message: `O carro com o id: ${idParaEditar} não existe`,
    });
  }

  const carrosAtualizados = carros.map((carro) =>
    carro.id === idParaEditar
      ? {
          ...carro,
          ...(nome && { nome }),
          ...(modelo && { modelo }),
          ...(ano && { ano }),
          ...(cor && { cor }),
          ...(qtdeVitorias && { qtdeVitorias }),
        }
      : carro
  );

  carros.splice(0, carros.length, ...carrosAtualizados);

  const carroEditado = carros.find((carro) => carro.id === idParaEditar);
  res.status(200).json({
    sucess: true,
    message: "Dados atualizados com sucesso do carro",
    carro: carroEditado,
  });
};

export { getAllCarros, getCarrosById, createCarro, deleteCarro, updateCarros };
