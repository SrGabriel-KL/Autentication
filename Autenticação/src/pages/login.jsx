import { Link } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-xl w-96">
        <h1 className="text-white text-2xl mb-6 text-center">Login</h1>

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

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded">
          Entrar
        </button>

        <p className="text-gray-400 mt-4 text-center">
          Não tem uma conta?{" "}
          <Link to="/register" className="text-blue-400">
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}