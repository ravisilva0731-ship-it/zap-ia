"use client";

import { useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowUpRight, Bot, Check, ChevronDown,
  CircleHelp, Clock3, Command, CreditCard, Headphones, LayoutDashboard,
  MessageCircle, MoreHorizontal, Plus, Search, Send, Settings, ShieldCheck,
  Sparkles, Users, Zap
} from "lucide-react";

const initialChats = [
  { name: "Mariana Costa", initials: "MC", color: "mint", message: "Oi! Vocês entregam no Centro?", time: "Agora", unread: 2, status: "Novo atendimento", channel: "WhatsApp" },
  { name: "Pedro Henrique", initials: "PH", color: "blue", message: "Pode me passar os valores?", time: " há 4 min", unread: 1, status: "Aguardando resposta", channel: "WhatsApp" },
  { name: "Camila Oliveira", initials: "CO", color: "pink", message: "Muito obrigada! 😊", time: "há 18 min", unread: 0, status: "Resolvido", channel: "WhatsApp" },
  { name: "Lucas Martins", initials: "LM", color: "gold", message: "Quero falar com atendente", time: "há 32 min", unread: 0, status: "Transferido", channel: "WhatsApp" },
];

export default function Home() {
  const [active, setActive] = useState("Visão geral");
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [agentOn, setAgentOn] = useState(true);
  const chat = initialChats[selected];

  const nav = [
    { label: "Visão geral", icon: LayoutDashboard },
    { label: "Conversas", icon: MessageCircle, count: "4" },
    { label: "Contatos", icon: Users },
    { label: "Meu agente", icon: Bot },
    { label: "Automação", icon: Zap },
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Zap size={20} fill="currentColor" /></div><div><strong>ZAP<span> IA</span></strong><small>WORKSPACE</small></div></div>
        <div className="workspace"><div className="workspace-avatar">S</div><div className="workspace-info"><b>Minha empresa</b><small>Plano de demonstração</small></div><ChevronDown size={15}/></div>
        <div className="nav-label">MENU PRINCIPAL</div>
        <nav>{nav.map(item => { const Icon = item.icon; return <button key={item.label} className={active===item.label?"nav-item active":"nav-item"} onClick={()=>setActive(item.label)}><Icon size={18}/><span>{item.label}</span>{item.count&&<em>{item.count}</em>}</button> })}</nav>
        <div className="nav-label tools-label">PREFERÊNCIAS</div>
        <button className="nav-item" onClick={()=>setActive("Configurações")}><Settings size={18}/><span>Configurações</span></button>
        <button className="nav-item" onClick={()=>setActive("Ajuda e suporte")}><CircleHelp size={18}/><span>Ajuda e suporte</span></button>
        <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><b>Desbloqueie todo o potencial</b><p>Conheça os recursos avançados do ZAP IA.</p><button onClick={()=>setActive("Planos")}>Conhecer planos <ArrowUpRight size={14}/></button></div><div className="profile"><div className="profile-avatar">R</div><div className="profile-info"><b>Ravi Silva</b><small>Administrador</small></div><MoreHorizontal size={18}/></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions"><div className="live-pill"><i/> Sistema operacional</div><button className="icon-btn"><Headphones size={18}/></button><button className="icon-btn"><Activity size={18}/></button><div className="top-avatar">R</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> SÁBADO, 12 DE DEZEMBRO</div><h1>{active==="Visão geral"?"Bom dia, Ravi.":active}<span className="wave">✳</span></h1><p>Acompanhe o que está acontecendo no seu atendimento hoje.</p></div><button className="primary-btn" onClick={()=>setShowNew(true)}><Plus size={17}/> Nova conversa</button></div>

          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Conversas recebidas</span><div className="stat-icon green"><MessageCircle size={17}/></div></div><div className="stat-number">128 <small className="positive"><ArrowUpRight size={13}/> 12,8%</small></div><div className="stat-foot">Comparado à semana passada</div><div className="mini-bars">{[25,38,30,52,43,68,58,80,62,90,73,100].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div></div>
            <div className="stat-card"><div className="stat-top"><span>Resolvidas pela IA</span><div className="stat-icon purple"><Bot size={17}/></div></div><div className="stat-number">94 <small className="positive"><ArrowUpRight size={13}/> 8,2%</small></div><div className="stat-foot">73% de resolução automática</div><div className="progress"><i style={{width:"73%"}}/></div></div>
            <div className="stat-card"><div className="stat-top"><span>Tempo médio de resposta</span><div className="stat-icon blue"><Clock3 size={17}/></div></div><div className="stat-number">18<small className="unit">seg</small> <small className="positive"><ArrowDownLeft size={13}/> 21%</small></div><div className="stat-foot">A IA responde em segundos</div><div className="sparkline"><svg viewBox="0 0 220 36" preserveAspectRatio="none"><path d="M0 27 C20 23 20 8 42 16 S72 31 91 17 S121 20 140 9 S170 25 188 12 S205 14 220 3" fill="none" stroke="currentColor" strokeWidth="2.5"/></svg></div></div>
            <div className="stat-card"><div className="stat-top"><span>Novos contatos</span><div className="stat-icon orange"><Users size={17}/></div></div><div className="stat-number">36 <small className="positive"><ArrowUpRight size={13}/> 4,6%</small></div><div className="stat-foot">Pessoas atendidas pela primeira vez</div><div className="stat-bottom-note"><span/> 8 contatos nas últimas 2 horas</div></div>
          </div>

          <div className="middle-grid">
            <section className="panel conversations-panel"><div className="panel-heading"><div><h2>Conversas recentes</h2><p>Veja e acompanhe seus atendimentos.</p></div><button className="text-btn" onClick={()=>setActive("Conversas")}>Ver todas <ArrowUpRight size={14}/></button></div><div className="search-box"><Search size={16}/><input placeholder="Buscar conversa..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><div className="chat-list">{initialChats.filter(c=>c.name.toLowerCase().includes(query.toLowerCase())).map((c)=>{const idx=initialChats.indexOf(c);return <button key={c.name} className={selected===idx?"chat-row selected":"chat-row"} onClick={()=>setSelected(idx)}><div className={"contact-avatar "+c.color}>{c.initials}</div><div className="chat-copy"><div className="chat-name">{c.name}<time>{c.time}</time></div><p>{c.message}</p><span className="channel-tag"><MessageCircle size={11}/> {c.channel}</span></div>{c.unread>0&&<b className="unread">{c.unread}</b>}</button>})}</div><div className="panel-footer"><span><i/> 4 conversas ativas</span><button onClick={()=>setActive("Conversas")}>Abrir caixa de entrada <ArrowUpRight size={13}/></button></div></section>

            <section className="panel agent-panel"><div className="panel-heading"><div><h2>Seu agente de IA</h2><p>Assistente virtual da sua empresa.</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div><div className="agent-hero"><div className="agent-orb"><div className="orb-inner"><Bot size={27}/></div><span/></div><div><h3>Assistente ZAP</h3><p><i className={agentOn?"online-dot":"offline-dot"}/>{agentOn?"Ativo e pronto para atender":"Agente pausado"}</p></div><button className={agentOn?"toggle on":"toggle"} onClick={()=>setAgentOn(!agentOn)} aria-label="Ativar ou pausar agente"><i/></button></div><div className="agent-metrics"><div><span>Atendimentos hoje</span><b>42</b></div><div><span>Taxa de resolução</span><b>96,4%</b></div></div><div className="agent-tip"><Sparkles size={16}/><p><b>Dica inteligente</b><br/>Seu agente está pronto para aprender sobre seus produtos, serviços e regras de atendimento.</p></div><button className="outline-btn" onClick={()=>setActive("Meu agente")}>Configurar meu agente <ArrowUpRight size={15}/></button></section>
          </div>

          <div className="bottom-grid"><section className="panel activity-panel"><div className="panel-heading"><div><h2>Atividade do atendimento</h2><p>Resumo das últimas interações.</p></div><button className="select-btn">Últimos 7 dias <ChevronDown size={14}/></button></div><div className="chart-legend"><span><i className="legend-green"/> Conversas recebidas</span><span><i className="legend-muted"/> Resolvidas pela IA</span></div><div className="chart"><div className="y-labels"><span>150</span><span>100</span><span>50</span><span>0</span></div><div className="chart-main"><div className="grid-lines"><i/><i/><i/><i/></div><svg viewBox="0 0 650 150" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#19c98b" stopOpacity=".22"/><stop offset="100%" stopColor="#19c98b" stopOpacity="0"/></linearGradient></defs><path d="M0 105 C35 95 45 80 90 90 S145 52 185 72 S235 40 278 61 S330 27 370 49 S420 35 463 54 S510 18 555 35 S610 12 650 22 L650 150 L0 150Z" fill="url(#area)"/><path d="M0 105 C35 95 45 80 90 90 S145 52 185 72 S235 40 278 61 S330 27 370 49 S420 35 463 54 S510 18 555 35 S610 12 650 22" fill="none" stroke="#19c98b" strokeWidth="3" strokeLinecap="round"/><path d="M0 125 C40 118 55 108 90 115 S150 85 185 102 S240 80 278 91 S330 70 370 88 S420 76 463 91 S510 62 555 78 S610 58 650 69" fill="none" stroke="#64756f" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5"/></svg><div className="x-labels"><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span><span>Dom</span></div></div></div></section><section className="panel setup-panel"><div className="panel-heading"><div><h2>Primeiros passos</h2><p>Prepare seu espaço de atendimento.</p></div><span className="setup-count">1 de 4</span></div><div className="setup-progress"><i/></div><div className="setup-item done"><div className="setup-check"><Check size={13}/></div><div><b>Crie seu espaço</b><small>Seu ambiente está configurado.</small></div></div><div className="setup-item"><div className="setup-check empty"/> <div><b>Personalize seu agente</b><small>Defina nome, tom de voz e instruções.</small></div></div><div className="setup-item"><div className="setup-check empty"/> <div><b>Conecte seu WhatsApp</b><small>Vincule o número da sua empresa.</small></div></div><div className="setup-item"><div className="setup-check empty"/> <div><b>Faça seu primeiro teste</b><small>Envie uma mensagem para seu agente.</small></div></div><button className="setup-link" onClick={()=>setActive("Meu agente")}>Continuar configuração <ArrowUpRight size={14}/></button></section></div>
          <footer className="footer"><span>© 2026 ZAP IA. Feito para simplificar conversas.</span><span><ShieldCheck size={13}/> Seus dados protegidos</span></footer>
        </div>
      </section>

      {showNew&&<div className="modal-backdrop" onClick={()=>setShowNew(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowNew(false)}>×</button><div className="modal-icon"><MessageCircle size={22}/></div><h2>Nova conversa</h2><p>O recurso de iniciar conversas será conectado ao WhatsApp na próxima etapa.</p><button className="primary-btn full" onClick={()=>{setShowNew(false);setActive("Conectar WhatsApp")}}>Configurar conexão <ArrowUpRight size={15}/></button></div></div>}
    </main>
  );
}
