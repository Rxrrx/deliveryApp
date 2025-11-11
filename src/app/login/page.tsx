"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type Account = { name: string; email: string; pass: string };

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const s = localStorage.getItem("session");
    if (s) router.replace("/");
  }, [router]);

  const canSubmit = useMemo(() => {
    if (mode === "signup") return !!name.trim() && !!email.trim() && !!pass;
    return !!email.trim() && !!pass;
  }, [mode, name, email, pass]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!canSubmit) return;

    const raw = localStorage.getItem("account");
    const saved: Account | null = raw ? JSON.parse(raw) : null;

    if (mode === "login") {
      if (!saved || saved.email !== email || saved.pass !== pass) {
        setError("Credenciales incorrectas");
        return;
      }
      localStorage.setItem("session", JSON.stringify({ name: saved.name, email: saved.email }));
      localStorage.removeItem("cart");
      router.replace("/");
      return;
    }

    const acc: Account = { name: name.trim(), email: email.trim(), pass };
    localStorage.setItem("account", JSON.stringify(acc));
    localStorage.setItem("session", JSON.stringify({ name: acc.name, email: acc.email }));
    localStorage.removeItem("cart");
    router.replace("/");
  }

  return (
    <div className="h-full flex items-center justify-center p-6 bg-[radial-gradient(60%_120%_at_50%_0%,#fff7ed,transparent_70%)]">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--brand-50)] text-[var(--brand)] text-xl font-bold">D</div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Bienvenido</h1>
          <p className="text-sm text-zinc-600">Ingresa para comenzar tu pedido</p>
        </div>

        <div className="card p-4">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 mb-4">
            <button
              type="button"
              onClick={() => { setMode("login"); setError(""); }}
              className={`py-2 rounded-lg text-sm ${mode === "login" ? "bg-white shadow font-medium" : "text-zinc-600"}`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => { setMode("signup"); setError(""); }}
              className={`py-2 rounded-lg text-sm ${mode === "signup" ? "bg-white shadow font-medium" : "text-zinc-600"}`}
            >
              Crear cuenta
            </button>
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && (
              <div className="space-y-2">
                <label className="text-xs text-zinc-600">Nombre</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" autoComplete="name" />
              </div>
            )}
            <div className="space-y-1">
              <label className="text-xs text-zinc-600">Correo</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="correo@ejemplo.com" autoComplete="email" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-600">Contraseña</label>
              <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="••••••••" autoComplete={mode === "login" ? "current-password" : "new-password"} />
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}

            <button disabled={!canSubmit} className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
              {mode === "login" ? "Entrar" : "Registrarme"}
            </button>
          </form>

          {mode === "login" && (
            <div className="mt-3 text-center">
              <button type="button" onClick={() => setMode("signup")} className="text-sm text-zinc-600 underline">
                ¿No tienes cuenta? Crear una
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
