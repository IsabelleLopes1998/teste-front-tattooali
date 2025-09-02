import { useState } from "react";
import { Link } from "react-router-dom"; // importa para poder voltar ao login

export default function Cadastro() {
  const [form, setForm] = useState({
    nome: "",
    sobrenome: "",
    contato: "",
    email: "",
    senha: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.nome.trim()) errs.nome = "Informe o nome.";
    if (!form.sobrenome.trim()) errs.sobrenome = "Informe o sobrenome.";
    if (!form.email.trim()) errs.email = "Informe o e-mail.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "E-mail inválido.";
    if (!form.senha || form.senha.length < 6)
      errs.senha = "A senha deve ter no mínimo 6 caracteres.";
    if (form.contato && form.contato.length < 8)
      errs.contato = "Contato muito curto (mín. 8 dígitos).";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    console.log("Cadastro enviado:", form);
    setSuccess("Cadastro realizado com sucesso!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      {/* Botão Voltar */}
      <Link
        to="/login"
        className="absolute top-6 left-6 text-gray-300 hover:text-white transition"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </Link>

      <div className="w-full max-w-lg">
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Cadastro</h1>
          <p className="text-gray-400">Preencha seus dados para começar</p>
        </div>

        {/* Card */}
        <div className="card p-8 rounded-2xl">
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            {/* Nome + Sobrenome */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-left text-sm font-medium text-white mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  className={`input-field w-full px-4 py-3 rounded-lg ${
                    errors.nome ? "border-red-600" : ""
                  }`}
                  placeholder="Seu nome"
                />
                {errors.nome && (
                  <p className="mt-1 text-sm text-red-500">{errors.nome}</p>
                )}
              </div>
              <div>
                <label className="block text-left text-sm font-medium text-white mb-2">
                  Sobrenome
                </label>
                <input
                  type="text"
                  name="sobrenome"
                  value={form.sobrenome}
                  onChange={handleChange}
                  className={`input-field w-full px-4 py-3 rounded-lg ${
                    errors.sobrenome ? "border-red-600" : ""
                  }`}
                  placeholder="Seu sobrenome"
                />
                {errors.sobrenome && (
                  <p className="mt-1 text-sm text-red-500">{errors.sobrenome}</p>
                )}
              </div>
            </div>

            {/* Contato */}
            <div>
              <label className="block text-left text-sm font-medium text-white mb-2">
                Contato (opcional)
              </label>
              <input
                type="text"
                name="contato"
                value={form.contato}
                onChange={handleChange}
                className={`input-field w-full px-4 py-3 rounded-lg ${
                  errors.contato ? "border-red-600" : ""
                }`}
                placeholder="(DDD) 90000-0000"
              />
              {errors.contato && (
                <p className="mt-1 text-sm text-red-500">{errors.contato}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-left text-sm font-medium text-white mb-2">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`input-field w-full px-4 py-3 rounded-lg ${
                  errors.email ? "border-red-600" : ""
                }`}
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Senha */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Senha
              </label>
              <input
                type={showPass ? "text" : "password"}
                name="senha"
                value={form.senha}
                onChange={handleChange}
                className={`input-field w-full px-4 py-3 rounded-lg ${
                  errors.senha ? "border-red-600" : ""
                }`}
                placeholder="Crie uma senha"
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                className="mt-1 text-sm text-gray-300 hover:text-white"
              >
                {showPass ? "Ocultar senha" : "Mostrar senha"}
              </button>
              {errors.senha && (
                <p className="mt-1 text-sm text-red-500">{errors.senha}</p>
              )}
            </div>

            {/* Botão */}
            <button
              type="submit"
              className="btn-primary w-full py-3 rounded-lg font-semibold text-base"
            >
              Criar conta
            </button>

            {/* Mensagem de sucesso */}
            {success && (
              <div className="mt-2 text-sm text-green-400">{success}</div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
