import { useState } from "react";

export default function VerifyCode() {
  const [code, setCode] = useState("");

  const handleVerify = () => {
    console.log("Código enviado:", code);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-xl w-96">
        <h1 className="text-white text-xl mb-4 text-center">
          Verificação em 2 etapas
        </h1>

        <input
          type="text"
          placeholder="Digite o código"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-gray-700 text-white"
        />

        <button
          onClick={handleVerify}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded"
        >
          Verificar
        </button>
      </div>
    </div>
  );
}