import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/register"
import VerifyCode from "./pages/verifycode"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verifycode" element={<VerifyCode />} />
    </Routes>
  )
}

export default App