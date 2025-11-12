
let professores = require('../dados');



const encontrarProfessor = (id) => {
  return professores.find(prof => prof.id === id);
};



exports.listarTodos = (req, res) => {
  res.status(200).json(professores);
};


exports.buscarPorId = (req, res) => {
  const { id } = req.params;
  const professor = encontrarProfessor(id);

  if (professor) {
    res.status(200).json(professor);
  } else {
    res.status(404).send('Professor não encontrado.');
  }
};


exports.listarTurmas = (req, res) => {
  const { id } = req.params;
  const professor = encontrarProfessor(id);

  if (professor) {
    res.status(200).json(professor.turmas);
  } else {
    res.status(404).send('Professor não encontrado.');
  }
};


exports.atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;

  const professor = encontrarProfessor(id);

  if (!professor) {
   
    return res.status(404).send('Id não existente');
  }

  
  professor.nome = nome;
  professor.idade = idade;
  professor.departamento = departamento;

  res.status(200).json(professor);
};


exports.adicionarTurma = (req, res) => {
  const { id } = req.params;

  const novaTurma = req.body;

  const professor = encontrarProfessor(id);

  if (!professor) {
    return res.status(404).send('Professor não encontrado.');
  }

  professor.turmas.push(novaTurma);
  res.status(201).json(professor);
}

exports.listarPorDepartamento = (req, res) => {
  const { departamento } = req.params;
  
  const filtrados = professores.filter(prof => 
    prof.departamento.toLowerCase() === departamento.toLowerCase()
  );

  res.status(200).json(filtrados);
};


exports.remova = (req, res) => {
  const { id } = req.params;
  const index = professores.findIndex(prof => prof.id === id);

  if (index === -1) {
  
    return res.status(404).send('Id não existente');
  }

 
  professores.splice(index, 1);
  
 
  res.status(204).send(); 
};