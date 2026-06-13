import { useState } from "react";

const days = [
  {
    day: "SEG", label: "Segunda", group: "Peito + Tríceps", isRest: false,
    exercises: [
      { name: "Supino Reto com Barra", sets: 4, reps: "15 / 12 / 10 / 10", rest: "60s", note: "Pirâmide — suba o peso a cada série. Base do Old School.", tag: "PIRÂMIDE" },
      { name: "Supino Inclinado com Halteres", sets: 3, reps: "12", rest: "60s", note: "Desça controlado (3s), suba explosivo. Foca na parte superior do peito." },
      { name: "Crucifixo no Cabo / Peck Deck", sets: 3, reps: "15", rest: "45s", note: "Contração máxima no centro. Finaliza o peito." },
      { name: "Tríceps Pulley → Tríceps Testa", sets: 4, reps: "12 + 12", rest: "60s", note: "Bi-set: execute os dois sem descanso. Só descansa após completar o par.", tag: "BI-SET" },
      { name: "Mergulho no Banco", sets: 3, reps: "15", rest: "45s", note: "Finalizador. Foca na contração do tríceps no topo." },
    ],
    cardio: "20 min caminhada rápida ou elíptico",
  },
  {
    day: "TER", label: "Terça", group: "Costas + Bíceps", isRest: false,
    exercises: [
      { name: "Puxada Frontal", sets: 4, reps: "15 / 12 / 10 / 8", rest: "60s", note: "Pirâmide — cotovelo puxa para baixo e trás. Cria o V do dorsal.", tag: "PIRÂMIDE" },
      { name: "Remada Curvada com Barra", sets: 4, reps: "10", rest: "60s", note: "Tronco quase paralelo ao chão. Aperta no topo por 1 segundo." },
      { name: "Remada Unilateral com Haltere", sets: 3, reps: "12 (cada lado)", rest: "45s", note: "Amplitude total. Não rotacione o tronco." },
      { name: "Rosca Direta → Rosca Alternada", sets: 5, reps: "20 / 15 / 12 / 10 / 8", rest: "60s", note: "Bi-set em pirâmide — ASSINATURA DO ALL DAY. Zero descanso entre os dois exercícios!", tag: "BI-SET PIRÂMIDE" },
      { name: "Rosca Martelo com Halteres", sets: 3, reps: "12", rest: "45s", note: "Finalizador de bíceps. Foca na cabeça longa e no braquial." },
    ],
    cardio: "20 min caminhada rápida ou elíptico",
  },
  {
    day: "QUA", label: "Quarta", group: "Descanso", isRest: true,
    tip: "30 min de caminhada leve (opcional). Seu corpo cresce no descanso — respeite esse dia.",
  },
  {
    day: "QUI", label: "Quinta", group: "Pernas + Abdômen", isRest: false,
    exercises: [
      { name: "Agachamento Livre", sets: 4, reps: "12", rest: "90s", note: "O rei dos exercícios. Iniciante: prioriza a técnica acima do peso. Coluna neutra.", tag: "COMPOSTO" },
      { name: "Leg Press 45°", sets: 4, reps: "15", rest: "60s", note: "Amplitude completa. Não trave o joelho no topo." },
      { name: "Cadeira Extensora", sets: 3, reps: "15", rest: "45s", note: "Última série: DROP SET — reduz 30% do peso e vai até a falha!", tag: "DROP SET" },
      { name: "Cadeira Flexora", sets: 3, reps: "15", rest: "45s", note: "Controle total. Não usa o quadril para puxar." },
      { name: "Stiff com Halteres", sets: 3, reps: "12", rest: "45s", note: "Foca na posterior da coxa. Sente o alongamento antes de subir." },
      { name: "Panturrilha em Pé", sets: 4, reps: "20", rest: "30s", note: "Sobe máximo e segura 2 segundos no topo. Não vai rápido." },
      { name: "Circuito: Prancha + Crunch + Elevação de Pernas", sets: 3, reps: "30s + 20 + 15", rest: "45s entre rounds", note: "Sem pausa entre os 3 movimentos. Descansa só depois de completar os 3.", tag: "CIRCUITO" },
    ],
    cardio: "25 min caminhada rápida ou bike",
  },
  {
    day: "SEX", label: "Sexta", group: "Ombros + Braços", isRest: false,
    exercises: [
      { name: "Desenvolvimento com Halteres", sets: 4, reps: "15 / 12 / 10 / 10", rest: "60s", note: "Pirâmide — ombros criam a ilusão de largura. A estrela do físico.", tag: "PIRÂMIDE" },
      { name: "Elevação Lateral", sets: 4, reps: "15", rest: "45s", note: "Cotovelo levemente flexionado. Controla a descida." },
      { name: "Elevação Frontal Alternada", sets: 3, reps: "12", rest: "45s", note: "Sem balançar o corpo. Foca no ombro anterior." },
      { name: "Crucifixo Invertido (ombro posterior)", sets: 3, reps: "15", rest: "45s", note: "Para o ombro 3D. Muita gente negligencia — não negligencie." },
      { name: "Rosca Martelo → Tríceps Corda no Pulley", sets: 4, reps: "12 + 12", rest: "60s", note: "Bi-set clássico All Day. Finaliza os braços com intensidade máxima!", tag: "BI-SET" },
      { name: "Rosca Direta no Cabo → Tríceps Pulley Inverso", sets: 3, reps: "12 + 12", rest: "60s", note: "Segundo bi-set — pump total para fechar a semana.", tag: "BI-SET" },
    ],
    cardio: "20 min caminhada rápida",
  },
  {
    day: "SAB", label: "Sábado", group: "Descanso", isRest: true,
    tip: "Descanso total. Coma bem, durma bem. O All Day é sobre consistência — não sobre destruição.",
  },
  {
    day: "DOM", label: "Domingo", group: "Descanso", isRest: true,
    tip: "Planeje a semana. Separa a mochila, os suplementos, a dieta. Mentalmente, você já está treinando.",
  },
];

const TAG_STYLES = {
  "PIRÂMIDE":       { bg: "#1C1000", border: "#C87A00", text: "#E8A800" },
  "BI-SET":         { bg: "#0D0820", border: "#5B4AE8", text: "#9B8EF5" },
  "BI-SET PIRÂMIDE":{ bg: "#1A0820", border: "#E85D90", text: "#F5A0C0" },
  "DROP SET":       { bg: "#1A0505", border: "#CC2222", text: "#FF6666" },
  "COMPOSTO":       { bg: "#051A0A", border: "#1E8A40", text: "#4DC472" },
  "CIRCUITO":       { bg: "#1A1700", border: "#B8A000", text: "#E8D000" },
};

const principles = [
  { title: "PIRÂMIDE", desc: "Começa mais leve e aumenta o peso a cada série. Aquece o músculo e depois vai pesado. Base do Old School." },
  { title: "BI-SET", desc: "Dois exercícios em sequência sem descanso entre eles. Assinatura do Jorlan, especialmente para braços. Intensidade máxima." },
  { title: "DROP SET", desc: "Ao terminar a última série, reduz o peso em ~30% e vai até a falha muscular. Técnica avançada usada pontualmente." },
  { title: "CONSISTÊNCIA", desc: "\"Fácil para quem tem ódio.\" O All Day não é sobre um treino incrível — é sobre nunca falhar um dia sem motivo sério." },
];

export default function AllDayTreino() {
  const [activeDay, setActiveDay] = useState(0);
  const current = days[activeDay];

  return (
    <div style={{ background: "#0A0A0A", minHeight: "100vh", color: "#EDEAE5", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>

      {/* HEADER */}
      <div style={{ background: "linear-gradient(160deg, #1E0A00 0%, #0A0A0A 60%)", padding: "28px 20px 20px", borderBottom: "1px solid #222" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <p style={{ color: "#E85D04", fontSize: 10, fontWeight: 800, letterSpacing: 5, textTransform: "uppercase", margin: "0 0 4px" }}>
            METODOLOGIA JORLAN VIEIRA
          </p>
          <h1 style={{ fontSize: 46, fontWeight: 900, margin: "0 0 6px", lineHeight: 1, letterSpacing: "-2px", textTransform: "uppercase" }}>
            ALL <span style={{ color: "#E85D04" }}>DAY</span>
          </h1>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["INICIANTE", "CUTTING", "4 DIAS/SEM"].map(tag => (
              <span key={tag} style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#555", border: "1px solid #2A2A2A", borderRadius: 4, padding: "2px 7px" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* DAY SELECTOR */}
      <div style={{ maxWidth: 580, margin: "0 auto", padding: "14px 20px 0" }}>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
          {days.map((d, i) => {
            const active = activeDay === i;
            return (
              <button
                key={d.day}
                onClick={() => setActiveDay(i)}
                style={{
                  flexShrink: 0, minWidth: 52,
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: active ? "1px solid #E85D04" : "1px solid #222",
                  background: active ? "#1C0B00" : d.isRest ? "#0D0D0D" : "#131313",
                  color: active ? "#E85D04" : d.isRest ? "#333" : "#666",
                  fontSize: 11, fontWeight: 800, letterSpacing: 1,
                  cursor: "pointer", textAlign: "center",
                  transition: "all 0.15s",
                }}
              >
                <div>{d.day}</div>
                <div style={{ fontSize: 7, marginTop: 2, fontWeight: 600, letterSpacing: 0.5, color: active ? "#E85D04" : d.isRest ? "#2A2A2A" : "#444" }}>
                  {d.isRest ? "OFF" : "TREINO"}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 580, margin: "0 auto", padding: "16px 20px 80px" }}>

        {/* Day Title */}
        <div style={{ marginBottom: 14, display: "flex", alignItems: "baseline", gap: 12 }}>
          <h2 style={{ fontSize: 22, fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: "-0.5px" }}>
            {current.label}
          </h2>
          <span style={{ fontSize: 13, fontWeight: 600, color: current.isRest ? "#333" : "#E85D04" }}>
            {current.group}
          </span>
        </div>

        {/* REST DAY */}
        {current.isRest ? (
          <div style={{ background: "#111", border: "1px solid #1E1E1E", borderRadius: 12, padding: "36px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🛌</div>
            <p style={{ color: "#444", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 12px" }}>DIA DE DESCANSO</p>
            <p style={{ color: "#444", fontSize: 13, lineHeight: 1.7, margin: 0 }}>{current.tip}</p>
          </div>
        ) : (
          <>
            {/* Cardio strip */}
            <div style={{ background: "#071207", border: "1px solid #143514", borderRadius: 8, padding: "10px 14px", marginBottom: 10, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18 }}>🏃</span>
              <div>
                <p style={{ color: "#27AE60", fontSize: 9, fontWeight: 800, letterSpacing: 2, margin: "0 0 1px", textTransform: "uppercase" }}>Cardio pós-treino (cutting)</p>
                <p style={{ color: "#555", fontSize: 12, margin: 0 }}>{current.cardio}</p>
              </div>
            </div>

            {/* Exercises */}
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {current.exercises.map((ex, i) => {
                const ts = ex.tag ? TAG_STYLES[ex.tag] : null;
                return (
                  <div
                    key={i}
                    style={{
                      background: "#121212",
                      border: ts ? `1px solid ${ts.border}30` : "1px solid #1E1E1E",
                      borderLeft: ts ? `3px solid ${ts.border}` : "3px solid #2A2A2A",
                      borderRadius: 10,
                      padding: "13px 14px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 5, gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#EDEAE5", flex: 1, lineHeight: 1.3 }}>{ex.name}</span>
                      {ex.tag && (
                        <span style={{
                          fontSize: 8, fontWeight: 900, letterSpacing: 0.8,
                          padding: "2px 6px", borderRadius: 4,
                          background: ts.bg, border: `1px solid ${ts.border}`,
                          color: ts.text, flexShrink: 0, whiteSpace: "nowrap",
                        }}>{ex.tag}</span>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 5 }}>
                      <span style={{ color: "#E85D04", fontSize: 11, fontWeight: 700 }}>{ex.sets}x</span>
                      <span style={{ color: "#777", fontSize: 11 }}>•</span>
                      <span style={{ color: "#999", fontSize: 11 }}>{ex.reps} reps</span>
                      <span style={{ color: "#777", fontSize: 11 }}>•</span>
                      <span style={{ color: "#555", fontSize: 11 }}>descanso {ex.rest}</span>
                    </div>
                    <p style={{ color: "#555", fontSize: 11, margin: 0, lineHeight: 1.5, fontStyle: "italic" }}>↳ {ex.note}</p>
                  </div>
                );
              })}
            </div>

            {/* Rest tip */}
            <div style={{ marginTop: 12, padding: "10px 14px", background: "#120A00", border: "1px solid #2A1800", borderRadius: 8 }}>
              <p style={{ color: "#E85D04", fontSize: 9, fontWeight: 800, letterSpacing: 2, margin: "0 0 3px", textTransform: "uppercase" }}>Descanso entre séries (cutting)</p>
              <p style={{ color: "#555", fontSize: 11, margin: 0 }}>
                Isoladores: 45s · Compostos: 60–90s · Bi-sets: só descansa <em>depois</em> de completar o par
              </p>
            </div>
          </>
        )}

        {/* Principles */}
        <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid #1A1A1A" }}>
          <p style={{ color: "#333", fontSize: 9, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase", margin: "0 0 14px" }}>OS PRINCÍPIOS ALL DAY</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {principles.map(p => (
              <div key={p.title} style={{ display: "flex", gap: 14 }}>
                <span style={{ color: "#E85D04", fontSize: 9, fontWeight: 900, letterSpacing: 1, minWidth: 80, paddingTop: 2, textTransform: "uppercase", flexShrink: 0 }}>
                  {p.title}
                </span>
                <span style={{ color: "#444", fontSize: 12, lineHeight: 1.6 }}>{p.desc}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: "12px 14px", background: "#0D0D0D", border: "1px solid #1A1A1A", borderRadius: 8 }}>
            <p style={{ color: "#E85D04", fontSize: 18, fontWeight: 900, fontStyle: "italic", margin: "0 0 4px", letterSpacing: "-0.5px" }}>
              "Fácil para quem tem ódio."
            </p>
            <p style={{ color: "#333", fontSize: 11, margin: 0 }}>— Jorlan Vieira, All Day Neguin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
