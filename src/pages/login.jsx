import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-blue-900/60 backdrop-blur-md p-8 rounded-2xl w-96 shadow-lg border border-blue-800">
        
        <h1 className="text-white text-2xl font-semibold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded-lg bg-blue-950 text-white border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          placeholder="Senha"
          className="w-full mb-4 p-3 rounded-lg bg-blue-950 text-white border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white p-3 rounded-lg font-medium">
          Entrar
        </button>

        <p className="text-blue-300 mt-4 text-center text-sm">
          Não tem uma conta?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}