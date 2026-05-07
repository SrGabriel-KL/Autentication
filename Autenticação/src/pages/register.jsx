import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-xl w-96">
        <h1 className="text-white text-2xl mb-6 text-center">Cadastro</h1>

        <input
          type="text"
          placeholder="Nome"
          className="w-full mb-4 p-3 rounded bg-gray-700 text-white"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded bg-gray-700 text-white"
        />

        <input
          type="password"
          placeholder="Senha"
          className="w-full mb-4 p-3 rounded bg-gray-700 text-white"
        />

        <button className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded">
          Criar conta 
        </button>

        <p className="text-gray-400 mt-4 text-center">
          Já tem conta?{" "}
          <Link to="/" className="text-blue-400">
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  );
}