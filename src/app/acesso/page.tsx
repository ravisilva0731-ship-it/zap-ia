"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabase, hasSupabaseConfig } from "@/lib/supabase";
import { Zap, Mail, Lock, ArrowRight } from "lucide-react";

export default function AccessPage() {
 const router=useRouter();
 const [mode,setMode]=useState<"login"|"signup">("login");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 async function submit(e:FormEvent){e.preventDefault();setError("");setNotice("");const supabase=getSupabase();if(!supabase){setError("A conexão com o banco ainda não foi configurada. Falta adicionar a URL e a chave pública do Supabase no ambiente do projeto.");return;}setBusy(true);try{if(mode==="signup"){const {data,error}=await supabase.auth.signUp({email,password});if(error)throw error;if(data.session)router.push("/configurar");else setNotice("Conta criada. Confira seu e-mail para confirmar o cadastro e depois entre.");}else{const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;router.push("/configurar");}}catch(err){setError(err instanceof Error?err.message:"Não foi possível concluir o acesso.");}finally{setBusy(false);}}
 return <main className="auth-shell"><div className="auth-card"><Link href="/" className="auth-brand"><span><Zap fill="currentColor"/></span>ZAP <i>IA</i></Link><div className="auth-kicker">SUA OPERAÇÃO, MAIS INTELIGENTE</div><h1>{mode==="login"?"Bem-vindo de volta":"Crie seu acesso"}</h1><p>Entre no painel da sua empresa para organizar pedidos, cardápio e atendimento.</p>{!hasSupabaseConfig&&<div className="auth-warning">Banco de dados ainda não conectado. O acesso ficará disponível assim que as variáveis do Supabase forem configuradas.</div>}<form onSubmit={submit}><label>E-mail<div><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="voce@empresa.com"/></div></label><label>Senha<div><Lock size={17}/><input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mínimo de 6 caracteres"/></div></label>{error&&<div className="auth-error">{error}</div>}{notice&&<div className="auth-success">{notice}</div>}<button disabled={busy}>{busy?"Aguarde...":mode==="login"?"Entrar no painel":"Criar minha conta"}<ArrowRight size={16}/></button></form><div className="auth-switch">{mode==="login"?"Ainda não tem acesso?":"Já possui uma conta?"} <button onClick={()=>setMode(mode==="login"?"signup":"login")}>{mode==="login"?"Criar conta":"Entrar"}</button></div><Link className="auth-back" href="/">Voltar ao site</Link></div></main>
}
