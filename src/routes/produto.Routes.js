import { Router } from "express";
import produtoController from "../controllers/produtoController.js";

const produtoRoutes = Router();

produtoRoutes.get('/', produtoController.buscarTodosProdutos);
produtoRoutes.get('/:id', produtoController.buscarProdutoPorID);
produtoRoutes.post('/', produtoController.incluirProduto);
produtoRoutes.put('/:id', produtoController.atualizarProduto);
produtoRoutes.delete('/:id', produtoController.excluirProduto);

export default produtoRoutes;