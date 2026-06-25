import { useState, useEffect, useCallback } from "react";
import { questions, DOMAINS } from "./questions";

const TOTAL = questions.length;
const TIME_LIMIT = 75 * 60;

// Generador pseudoaleatorio con semilla (Mulberry32)
function mulberry32(seed) {
  return function() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// Semilla basada en la fecha — cambia cada día, reproducible el mismo día
function getDailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function shuffle(arr, seed) {
  const rng = mulberry32(seed ?? Math.floor(Math.random() * 999999));
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getTodayLabel() {
  return new Date().toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
}

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [shuffled, setShuffled] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [attempts, setAttempts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gail_attempts") || "[]"); } catch { return []; }
  });
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    if (screen !== "quiz") return;
    if (timeLeft <= 0) { finishQuiz(); return; }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [screen, timeLeft]);

  const startQuiz = () => {
    // Usa semilla diaria — mismo orden todo el día, diferente cada día
    const s = shuffle(questions, getDailySeed());
    setShuffled(s);
    setCurrent(0);
    setAnswers({});
    setSelected(null);
    setRevealed(false);
    setTimeLeft(TIME_LIMIT);
    setScreen("quiz");
  };

  const handleSelect = (idx) => {
    if (revealed) return;
    setSelected(idx);
  };

  const handleConfirm = () => {
    if (selected === null || revealed) return;
    const q = shuffled[current];
    setAnswers(prev => ({ ...prev, [q.id]: selected }));
    setRevealed(true);
  };

  const handleNext = () => {
    if (current + 1 >= shuffled.length) { finishQuiz(); return; }
    setCurrent(c => c + 1);
    setSelected(null);
    setRevealed(false);
  };

  const finishQuiz = useCallback(() => {
    const correct = shuffled.filter(q => answers[q.id] === q.correct).length;
    const total = Object.keys(answers).length;
    const attempt = {
      date: new Date().toLocaleDateString("es-CL"),
      score: total > 0 ? Math.round(correct / total * 100) : 0,
      correct,
      total,
      weakest: getWeakestDomain(shuffled, answers),
      answers: { ...answers },
    };
    const updated = [...attempts, attempt].slice(-10);
    setAttempts(updated);
    try { localStorage.setItem("gail_attempts", JSON.stringify(updated)); } catch {}
    setScreen("results");
  }, [shuffled, answers, attempts]);

  const getWeakestDomain = (qs, ans) => {
    const domainStats = DOMAINS.map((_, di) => {
      const dqs = qs.filter(q => q.domain === di && ans[q.id] !== undefined);
      if (!dqs.length) return { name: DOMAINS[di], pct: 100 };
      const ok = dqs.filter(q => ans[q.id] === q.correct).length;
      return { name: DOMAINS[di], pct: Math.round(ok / dqs.length * 100) };
    });
    return domainStats.sort((a, b) => a.pct - b.pct)[0]?.name || "—";
  };

  const getDomainStats = () => {
    return DOMAINS.map((name, di) => {
      const dqs = shuffled.filter(q => q.domain === di && answers[q.id] !== undefined);
      if (!dqs.length) return { name, pct: null, ok: 0, total: 0 };
      const ok = dqs.filter(q => answers[q.id] === q.correct).length;
      return { name, pct: Math.round(ok / dqs.length * 100), ok, total: dqs.length };
    });
  };

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = shuffled.filter(q => answers[q.id] === q.correct).length;
  const overallPct = totalAnswered > 0 ? Math.round(totalCorrect / totalAnswered * 100) : 0;
  const q = shuffled[current];
  const timerRed = timeLeft < 300;

  if (screen === "home") return <Home onStart={startQuiz} attempts={attempts} onClearAttempts={() => { setAttempts([]); localStorage.removeItem("gail_attempts"); }} />;
  if (screen === "results") return <Results pct={overallPct} correct={totalCorrect} total={totalAnswered} domainStats={getDomainStats()} attempts={attempts} onRestart={startQuiz} onReview={() => { setReviewIndex(0); setScreen("review"); }} />;
  if (screen === "review") return <Review shuffled={shuffled} answers={answers} index={reviewIndex} setIndex={setReviewIndex} onBack={() => setScreen("results")} />;

  return (
    <div className="app">
      <header className="quiz-header">
        <div className="header-left">
          <span className="logo-text">SIMULACRO · <strong>Generative AI Leader</strong></span>
          <span className="progress-pill">Pregunta <strong>{current + 1}</strong>/{TOTAL} · Aciertos <strong>{totalCorrect}</strong></span>
        </div>
        <div className={`timer ${timerRed ? "timer-red" : ""}`}>{formatTime(timeLeft)}</div>
      </header>

      <main className="quiz-main">
        <div className="domain-tag">Dominio {q.domain + 1} — {DOMAINS[q.domain]}</div>

        <div className="scenario-box">
          <p className="scenario-text">{q.scenario}</p>
        </div>

        <p className="question-text">{q.question}</p>

        <div className="options-list">
          {q.options.map((opt, i) => {
            let cls = "option";
            if (revealed) {
              if (i === q.correct) cls += " option-correct";
              else if (i === selected && i !== q.correct) cls += " option-wrong";
              else cls += " option-dim";
            } else if (selected === i) {
              cls += " option-selected";
            }
            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={revealed}>
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                <span className="opt-text">{opt}</span>
              </button>
            );
          })}
        </div>

        {!revealed && (
          <button className={`confirm-btn ${selected === null ? "confirm-disabled" : ""}`} onClick={handleConfirm} disabled={selected === null}>
            Confirmar respuesta
          </button>
        )}

        {revealed && (
          <div className="feedback-box">
            <div className={`feedback-header ${answers[q.id] === q.correct ? "fb-correct" : "fb-wrong"}`}>
              {answers[q.id] === q.correct ? "✓ Correcto" : "✗ Incorrecto — la respuesta era " + String.fromCharCode(65 + q.correct)}
            </div>
            <div className="feedback-body">
              {q.explanation.split("\n").map((line, i) => {
                if (!line.trim()) return <br key={i} />;
                if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="fb-section-title">{line.replace(/\*\*/g, "")}</p>;
                const parts = line.split(/(\*\*[^*]+\*\*)/g);
                return (
                  <p key={i} className="fb-line">
                    {parts.map((part, j) =>
                      part.startsWith("**") && part.endsWith("**")
                        ? <strong key={j}>{part.replace(/\*\*/g, "")}</strong>
                        : part
                    )}
                  </p>
                );
              })}
            </div>
            <button className="next-btn" onClick={handleNext}>
              {current + 1 >= shuffled.length ? "Ver resultados →" : "Siguiente pregunta →"}
            </button>
          </div>
        )}
      </main>

      <div className="progress-bar-outer">
        <div className="progress-bar-inner" style={{ width: `${((current + (revealed ? 1 : 0)) / TOTAL) * 100}%` }} />
      </div>
    </div>
  );
}

function Home({ onStart, attempts, onClearAttempts }) {
  const today = getTodayLabel();
  return (
    <div className="home">
      <div className="home-inner">
        <div className="home-eyebrow">GOOGLE CLOUD CERTIFICATION</div>
        <h1 className="home-title">Simulacro Generative AI Leader</h1>
        <div className="home-meta-grid">
          <div className="home-meta-item"><span className="hm-num">{TOTAL}</span><span className="hm-label">preguntas</span></div>
          <div className="home-meta-item"><span className="hm-num">75</span><span className="hm-label">min máx.</span></div>
          <div className="home-meta-item"><span className="hm-num">4</span><span className="hm-label">dominios</span></div>
          <div className="home-meta-item"><span className="hm-num">⚡</span><span className="hm-label">feedback al instante</span></div>
        </div>
        <div className="daily-badge">
          <span className="daily-icon">📅</span>
          <span className="daily-text">Set de hoy · <strong>{today}</strong> · el orden cambia cada día</span>
        </div>
        <p className="home-desc">Preguntas de liderazgo, negocio y adopción de IA al estilo del examen real de Google. Escenarios empresariales, opciones confusas intencionadamente, única respuesta más correcta.</p>
        <button className="start-btn" onClick={onStart}>Comenzar simulacro →</button>

        {attempts.length > 0 && (
          <div className="attempts-section">
            <div className="attempts-title">Tus intentos anteriores</div>
            <table className="attempts-table">
              <thead><tr><th>Fecha</th><th>%</th><th>Más débil</th></tr></thead>
              <tbody>
                {attempts.slice(-5).reverse().map((a, i) => (
                  <tr key={i}>
                    <td>{a.date}</td>
                    <td className={a.score >= 80 ? "score-good" : a.score >= 60 ? "score-mid" : "score-bad"}>{a.score}%</td>
                    <td>{a.weakest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="clear-btn" onClick={onClearAttempts}>Borrar historial</button>
          </div>
        )}

        <div className="domain-preview">
          <div class="dp-title">Distribución por dominio</div>
          {DOMAINS.map((d, i) => {
            const count = questions.filter(q => q.domain === i).length;
            const pct = Math.round(count / TOTAL * 100);
            return (
              <div key={i} className="dp-row">
                <span className="dp-name">Dom. {i+1} — {d}</span>
                <div className="dp-bar-wrap"><div className="dp-bar" style={{ width: `${pct}%` }} /></div>
                <span className="dp-count">{count} pregs.</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Results({ pct, correct, total, domainStats, attempts, onRestart, onReview }) {
  const label = pct >= 80 ? "Aprobado ✓" : pct >= 60 ? "A reforzar" : "Necesita trabajo";
  const labelCls = pct >= 80 ? "result-label-pass" : pct >= 60 ? "result-label-mid" : "result-label-fail";
  return (
    <div className="results">
      <div className="results-inner">
        <div className="eyebrow">RESULTADOS · Generative AI Leader</div>
        <div className={`big-pct ${labelCls}`}>{pct}%</div>
        <div className={`result-label ${labelCls}`}>{label}</div>
        <p className="result-sub">{correct} correctas de {total} respondidas</p>

        <div className="domain-results">
          <div className="dr-title">Desempeño por dominio</div>
          <div className="dr-legend"><span className="leg pass">≥80% sólido</span><span className="leg mid">60–79% a reforzar</span><span className="leg fail">&lt;60% débil</span></div>
          {domainStats.map((d, i) => (
            <div key={i} className="dr-row">
              <div className="dr-name">Dom. {i+1} — {d.name}</div>
              <div className="dr-bar-wrap">
                <div className={`dr-bar ${d.pct === null ? "" : d.pct >= 80 ? "drb-pass" : d.pct >= 60 ? "drb-mid" : "drb-fail"}`}
                  style={{ width: `${d.pct ?? 0}%` }} />
              </div>
              <div className={`dr-pct ${d.pct === null ? "" : d.pct >= 80 ? "score-good" : d.pct >= 60 ? "score-mid" : "score-bad"}`}>
                {d.pct !== null ? `${d.pct}%` : "—"}
              </div>
            </div>
          ))}
        </div>

        <div className="result-actions">
          <button className="start-btn" onClick={onReview}>Revisar respuestas</button>
          <button className="restart-btn" onClick={onRestart}>Nuevo simulacro</button>
        </div>
      </div>
    </div>
  );
}

function Review({ shuffled, answers, index, setIndex, onBack }) {
  const q = shuffled[index];
  const userAnswer = answers[q?.id];
  const isCorrect = userAnswer === q?.correct;

  if (!q) return null;

  return (
    <div className="app">
      <header className="quiz-header">
        <div className="header-left">
          <button className="back-link" onClick={onBack}>← Volver a resultados</button>
        </div>
        <span className="progress-pill">Revisando {index + 1}/{shuffled.length}</span>
      </header>

      <main className="quiz-main">
        <div className="domain-tag">Dominio {q.domain + 1} — {DOMAINS[q.domain]}</div>
        <div className="scenario-box"><p className="scenario-text">{q.scenario}</p></div>
        <p className="question-text">{q.question}</p>

        <div className="options-list">
          {q.options.map((opt, i) => {
            let cls = "option";
            if (i === q.correct) cls += " option-correct";
            else if (i === userAnswer && i !== q.correct) cls += " option-wrong";
            else cls += " option-dim";
            return (
              <button key={i} className={cls} disabled>
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                <span className="opt-text">{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="feedback-box">
          <div className={`feedback-header ${isCorrect ? "fb-correct" : "fb-wrong"}`}>
            {userAnswer === undefined ? "Sin respuesta" : isCorrect ? "✓ Respondiste correctamente" : `✗ Respondiste ${String.fromCharCode(65 + userAnswer)} — Correcta: ${String.fromCharCode(65 + q.correct)}`}
          </div>
          <div className="feedback-body">
            {q.explanation.split("\n").map((line, i) => {
              if (!line.trim()) return <br key={i} />;
              if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="fb-section-title">{line.replace(/\*\*/g, "")}</p>;
              const parts = line.split(/(\*\*[^*]+\*\*)/g);
              return (
                <p key={i} className="fb-line">
                  {parts.map((part, j) =>
                    part.startsWith("**") && part.endsWith("**")
                      ? <strong key={j}>{part.replace(/\*\*/g, "")}</strong>
                      : part
                  )}
                </p>
              );
            })}
          </div>
          <div className="review-nav">
            <button className="nav-btn" onClick={() => setIndex(i => i - 1)} disabled={index === 0}>← Anterior</button>
            <button className="nav-btn" onClick={() => setIndex(i => i + 1)} disabled={index === shuffled.length - 1}>Siguiente →</button>
          </div>
        </div>
      </main>
    </div>
  );
}
