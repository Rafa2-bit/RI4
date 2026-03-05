import {Cliente, Endereco, Telefone, Empresa} from '../modules/index.js';


const empresa1 = new Empresa('Empresa XYZ', 'XYZ Ltda', '12.345.678/0001-00', new Endereco('Avenida B', 456, 'Cidade Z', 'Estado W'));
empresa1.telefone.add(new Telefone('99887766', '21'));

const cliente1 = new Cliente('João', '123.456.789-00', new Endereco('Rua A', 123, 'Cidade X', 'Estado Y'));
cliente1.telefone.add(new Telefone('987654321', '11'));
cliente1.telefone.add(new Telefone('912345678', '11'));

const cliente2 = new Cliente('Maria', '987.654.321-00', new Endereco('Rua B', 456, 'Cidade Y', 'Estado Z'));
cliente2.telefone.add(new Telefone('99887766', '21'));
cliente2.telefone.add(new Telefone('91234567', '21'));

const cliente3 = new Cliente('Pedro', '456.789.123-00', new Endereco('Rua C', 789, 'Cidade Z', 'Estado W'));
cliente3.telefone.add(new Telefone('98765432', '31'));
cliente3.telefone.add(new Telefone('9123456', '31'));

const cliente4 = new Cliente('Ana', '789.123.456-00', new Endereco('Rua D', 321, 'Cidade W', 'Estado V'));
cliente4.telefone.add(new Telefone('9988776', '41'));
cliente4.telefone.add(new Telefone('912345', '41'));

const cliente5 = new Cliente('Carlos', '321.654.987-00', new Endereco('Rua E', 654, 'Cidade V', 'Estado U'));
cliente5.telefone.add(new Telefone('9876543', '51'));
cliente5.telefone.add(new Telefone('91234', '51'));


empresa1.clientes.add(cliente1);
empresa1.clientes.add(cliente2);
empresa1.clientes.add(cliente3);
empresa1.clientes.add(cliente4);
empresa1.clientes.add(cliente5);

console.log(empresa1.detalhes());