import {useState} from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { Link } from "react-router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit( e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({email, password});
  }
  return (
    <form className="flex h-screen items-center justify-center bg-[#161410]"
    onSubmit={handleSubmit}>
      <div className="flex flex-col items-center justify-center gap-2">
        <img src="/logo.png" alt="Logo" className="mb-4" />
        <Input title="Email" type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input title="Password" type="password" placeholder="password" onChange={(e)=> setPassword(e.target.value)} />
        <Button title="Login"/>
        <Link to="/register" className="w-full">
          <Button title="Não tenho uma conta" variant="outline"></Button>
        </Link>
      </div>
    </form>
  );
};

export default Login;