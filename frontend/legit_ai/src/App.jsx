import React, { useState, useEffect } from "react";
import api from "./api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Radar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Modern color palette
const colors = {
  bgPrimary: '#0a1929',
  bgSecondary: '#132f4c',
  bgCard: '#1e3a5f',
  bgHover: '#2a4a6f',
  accent: '#4a9eff',
  accentHover: '#6bb0ff',
  success: '#4ade80',
  warning: '#fbbf24',
  danger: '#f87171',
  textPrimary: '#e2e8f0',
  textSecondary: '#94a3b8',
  border: '#1e3a5f',
  gradientStart: '#667eea',
  gradientEnd: '#764ba2'
};

const isErrorMessage = (text = "") => /(error|denied|invalid|access denied|not yet approved|please authenticate|failed)/i.test(text);

function Nav({ page, setPage, user, onSignOut, isAdmin, setIsAdmin, onLogoClick }) {
  const navLinks = [
    { key: "legal-analysis", label: "Legal Analysis" },
    { key: "knowledge", label: "Knowledge Management" },
    { key: "xai-docs", label: "XAI Documentation" },
    { key: "admin", label: "Admin Panel" }
  ];

  const authActions = user ? (
    <>
      <span style={{ color: colors.textSecondary, fontSize: 14 }}>Signed in: {user.name}</span>
      <button
        onClick={onSignOut}
        style={{
          background: colors.danger,
          color: colors.textPrimary,
          border: "none",
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: 8,
          fontWeight: "500",
          transition: "all 0.2s",
          fontSize: 14
        }}
        onMouseEnter={(e) => (e.target.style.background = "#ef4444")}
        onMouseLeave={(e) => (e.target.style.background = colors.danger)}
      >
        Sign out
      </button>
    </>
  ) : (
    <button
      onClick={() => setPage("login")}
      style={{
        background: colors.accent,
        color: colors.textPrimary,
        border: "none",
        padding: "10px 20px",
        cursor: "pointer",
        borderRadius: 8,
        fontWeight: "500",
        transition: "all 0.2s",
        fontSize: 14
      }}
      onMouseEnter={(e) => (e.target.style.background = colors.accentHover)}
      onMouseLeave={(e) => (e.target.style.background = colors.accent)}
    >
      Sign in / Up
    </button>
  );

  return (
    <div
      style={{
        background: `linear-gradient(120deg, ${colors.bgSecondary} 0%, ${colors.bgPrimary} 100%)`,
        color: colors.textPrimary,
        borderBottom: `1px solid rgba(255,255,255,0.08)`,
        boxShadow: "0 5px 20px rgba(0,0,0,0.35)",
        padding: "18px 32px 24px"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16
        }}
      >
        <button
          onClick={onLogoClick}
          style={{
            background: "radial-gradient(circle at center, rgba(255,255,255,0.18), rgba(255,255,255,0.05))",
            border: "none",
            color: "#f4f7ff",
            cursor: "pointer",
            fontSize: 44,
            fontFamily: "'Grained', 'Times New Roman', serif",
            fontWeight: 700,
            padding: "8px 32px",
            borderRadius: 20,
            letterSpacing: "2px",
            textTransform: "capitalize",
            textShadow: "0 0 20px rgba(74,158,255,0.75), 0 0 40px rgba(74,158,255,0.55)",
            boxShadow: "0 15px 35px rgba(10,25,41,0.55)",
            transition: "all 0.4s"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-4px)";
            e.target.style.boxShadow = "0 22px 45px rgba(10,25,41,0.65)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 15px 35px rgba(10,25,41,0.55)";
          }}
        >
          Legit&nbsp;AI
        </button>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "flex-end",
            flex: 1
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              background: "rgba(0,0,0,0.2)",
              borderRadius: 12,
              padding: "8px 12px",
              border: "1px solid rgba(255,255,255,0.15)"
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => setPage(link.key)}
                style={{
                  background:
                    page === link.key ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.03)",
                  color: colors.textPrimary,
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                  borderRadius: 8,
                  fontWeight: page === link.key ? "600" : "400",
                  transition: "all 0.2s",
                  fontSize: 14
                }}
                onMouseEnter={(e) => {
                  if (page !== link.key) e.target.style.background = "rgba(255,255,255,0.1)";
                }}
                onMouseLeave={(e) => {
                  if (page !== link.key) e.target.style.background = "rgba(255,255,255,0.03)";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(0,0,0,0.25)",
              borderRadius: 12,
              padding: "8px 16px",
              border: "1px solid rgba(255,255,255,0.15)"
            }}
          >
            {authActions}
          </div>
        </div>
      </div>
      <span
        style={{
          display: "inline-block",
          marginTop: 12,
          fontSize: 12,
          letterSpacing: "3px",
          color: colors.textSecondary,
          textTransform: "uppercase"
        }}
      >
        Intelligent Legal Operations Suite
      </span>
    </div>
  );
}

// Legal Analysis Component with SHAP & LIME
function LegalAnalysis() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("");
  const [shapExplanation, setShapExplanation] = useState("");
  const [shapImage, setShapImage] = useState("");
  const [limeExplanation, setLimeExplanation] = useState("");
  const [limeImage, setLimeImage] = useState("");
  const [metrics, setMetrics] = useState(null);
  const [similarFacts, setSimilarFacts] = useState([]);
  const [scores, setScores] = useState([]);

  async function analyzeQuery() {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await api.post("/api/legal/query", { query });
      setResponse(res.data.response || "");
      setVerificationStatus(res.data.verification_status || "");
      setShapExplanation(res.data.shap_explanation || "");
      setShapImage(res.data.shap_image || "");
      setLimeExplanation(res.data.lime_explanation || "");
      setLimeImage(res.data.lime_image || "");
      setMetrics(res.data.metrics || null);
      setSimilarFacts(res.data.similar_facts || []);
      setScores(res.data.scores || []);
    } catch(e) {
      setResponse(`Error: ${e.response?.data?.error || e.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding:32, background: colors.bgPrimary, minHeight:"100vh", color: colors.textPrimary }}>
      <h1 style={{ color: colors.textPrimary, marginBottom:32, fontSize:32, fontWeight:"700", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif", letterSpacing: "0.5px" }}>
        LEGAL AI ASSISTANT
      </h1>
      
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, marginBottom:24 }}>
        <div>
          <h3 style={{ color: colors.textPrimary, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>LEGAL QUERY</h3>
          <textarea 
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            placeholder="Enter your legal question..."
            rows={6}
            style={{ 
              width:"100%", 
              padding:18, 
              fontSize:15, 
              borderRadius:12, 
              border:`2px solid ${colors.border}`, 
              background: colors.bgCard, 
              color: colors.textPrimary,
              fontFamily: "inherit",
              resize: "vertical",
              lineHeight: 1.6,
              boxSizing: "border-box"
            }}
          />
          <button 
            onClick={analyzeQuery} 
            disabled={loading}
            style={{ 
              marginTop:16, 
              padding:"14px 28px", 
              background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientEnd} 100%)`,
              color: colors.textPrimary, 
              border:"none", 
              borderRadius:12, 
              cursor: loading ? "not-allowed" : "pointer", 
              fontSize:16, 
              fontWeight:"600",
              boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              transition: "all 0.2s",
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => { if (!loading) e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.5)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)"; }}
          >
            {loading ? "Analyzing..." : "Analyze Legal Query"}
          </button>
        </div>
        
        <div>
          <h3 style={{ color: colors.textPrimary, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>LEGAL RESPONSE</h3>
          <div 
            style={{ 
              minHeight:200, 
              maxHeight:300,
              padding:20, 
              background: colors.bgCard, 
              borderRadius:12, 
              border:`2px solid ${colors.border}`,
              whiteSpace:"pre-wrap",
              color: colors.textPrimary,
              overflowY: "auto",
              fontSize:14,
              lineHeight:1.6
            }}
          >
            {response || "Enter a query and click Analyze..."}
          </div>
          
          <h3 style={{ color: colors.textPrimary, marginTop:20, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>VERIFICATION STATUS</h3>
          <div 
            style={{ 
              padding:16, 
              background: colors.bgCard, 
              borderRadius:12, 
              border:`2px solid ${colors.border}`,
              color: colors.textPrimary,
              fontSize:14,
              fontWeight:"500"
            }}
          >
            {verificationStatus || "No status yet"}
          </div>

          {/* Semantic Similarity Analysis */}
          {similarFacts.length > 0 && scores.length > 0 && (
            <>
              <h3 style={{ color: colors.textPrimary, marginTop:20, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
                Semantic Similarity Analysis
              </h3>
              <div 
                style={{ 
                  padding:16, 
                  background: colors.bgCard, 
                  borderRadius:12, 
                  border:`2px solid ${colors.border}`,
                  color: colors.textPrimary
                }}
              >
                <div style={{ marginBottom:12 }}>
                  <strong>Top Match:</strong> {(scores[0] * 100).toFixed(1)}% similarity
                  <div style={{ 
                    marginTop:8, 
                    padding:12, 
                    background: colors.bgSecondary, 
                    borderRadius:8,
                    fontSize:13,
                    color: colors.textSecondary
                  }}>
                    {similarFacts[0]}
                  </div>
                </div>
                {similarFacts.length > 1 && (
                  <div style={{ fontSize:13, color: colors.textSecondary }}>
                    <strong>Additional matches:</strong> {similarFacts.length - 1} more provision(s) found
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* XAI Explanations */}
      {(shapExplanation || limeExplanation) && (
        <div style={{ marginTop:24, padding:24, background: colors.bgCard, borderRadius:12, border:`2px solid ${colors.border}` }}>
          <h2 style={{ color: colors.textPrimary, marginBottom:20, fontSize:22, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
            XAI Explanation (SHAP + LIME)
          </h2>
          
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            {shapExplanation && (
              <div>
                <h3 style={{ color: colors.textPrimary, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>SHAP Feature Importance</h3>
                {shapImage && (
                  <div style={{ marginBottom:12, borderRadius:8, overflow:"hidden" }}>
                    <img 
                      src={`data:image/png;base64,${shapImage}`} 
                      alt="SHAP Analysis" 
                      style={{ maxWidth:"100%", height:"auto", display:"block" }}
                    />
                  </div>
                )}
                <div 
                  style={{ 
                    padding:16, 
                    background: colors.bgSecondary, 
                    borderRadius:8,
                    fontSize:13,
                    lineHeight:1.6,
                    color: colors.textSecondary
                  }}
                  dangerouslySetInnerHTML={{ __html: shapExplanation.replace(/\n/g, '<br/>') }}
                />
              </div>
            )}
            
            {limeExplanation && (
              <div>
                <h3 style={{ color: colors.textPrimary, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>LIME Local Explanation</h3>
                {limeImage && (
                  <div style={{ marginBottom:12, borderRadius:8, overflow:"hidden" }}>
                    <img 
                      src={`data:image/png;base64,${limeImage}`} 
                      alt="LIME Analysis" 
                      style={{ maxWidth:"100%", height:"auto", display:"block" }}
                    />
                  </div>
                )}
                <div 
                  style={{ 
                    padding:16, 
                    background: colors.bgSecondary, 
                    borderRadius:8,
                    fontSize:13,
                    lineHeight:1.6,
                    color: colors.textSecondary
                  }}
                  dangerouslySetInnerHTML={{ __html: limeExplanation.replace(/\n/g, '<br/>') }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Similar Facts with Compact Chart */}
      {similarFacts.length > 0 && (
        <div style={{ marginTop:24, padding:24, background: colors.bgCard, borderRadius:12, border:`2px solid ${colors.border}` }}>
          <h3 style={{ color: colors.textPrimary, marginBottom:16, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>Matching Analysis</h3>
          
          {/* Compact Bar Chart */}
          {scores.length > 0 && (
            <div style={{ marginBottom:24, background: colors.bgSecondary, padding:20, borderRadius:12, height:250 }}>
              <Bar
                data={{
                  labels: similarFacts.slice(0, 5).map((fact, i) => {
                    const shortFact = fact.length > 40 ? fact.substring(0, 40) + "..." : fact;
                    return `Match ${i + 1}`;
                  }),
                  datasets: [{
                    label: 'Similarity Score (%)',
                    data: scores.slice(0, 5).map(s => parseFloat((s * 100).toFixed(1))),
                    backgroundColor: scores.slice(0, 5).map(s => {
                      if (s > 0.75) return colors.success;
                      if (s > 0.55) return colors.warning;
                      return colors.danger;
                    }),
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: 6
                  }]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: true,
                      labels: { color: colors.textPrimary, font: { size: 12 } }
                    },
                    title: {
                      display: false
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100,
                      ticks: { color: colors.textSecondary, font: { size: 11 } },
                      grid: { color: 'rgba(255,255,255,0.05)' }
                    },
                    x: {
                      ticks: { color: colors.textSecondary, font: { size: 11 } },
                      grid: { display: false }
                    }
                  }
                }}
              />
            </div>
          )}
          
          <div style={{ display:"grid", gap:8 }}>
            {similarFacts.map((fact, i) => (
              <div 
                key={i} 
                style={{ 
                  padding:16, 
                  background: colors.bgSecondary, 
                  borderRadius:8,
                  border: `1px solid ${colors.border}`
                }}
              >
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:12 }}>
                  <span style={{ color: colors.textPrimary, fontSize:14, flex:1 }}>{fact}</span>
                  {scores[i] !== undefined && (
                    <span style={{ 
                      padding:"6px 14px", 
                      background: scores[i] > 0.75 ? colors.success : scores[i] > 0.55 ? colors.warning : colors.danger,
                      borderRadius:6,
                      fontWeight:"600",
                      fontSize:13,
                      color: colors.bgPrimary,
                      minWidth: 60,
                      textAlign: "center"
                    }}>
                      {(scores[i] * 100).toFixed(1)}%
                    </span>
                  )}
        </div>
      </div>
            ))}
          </div>
        </div>
      )}

      {/* Metrics with Compact Radar Chart */}
      {metrics && (
        <div style={{ marginTop:24, padding:24, background: colors.bgCard, borderRadius:12, border:`2px solid ${colors.border}` }}>
          <h3 style={{ color: colors.textPrimary, marginBottom:16, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>Performance Metrics</h3>
          
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            {/* Compact Radar Chart */}
            <div style={{ background: colors.bgSecondary, padding:20, borderRadius:12, height:280 }}>
              <Radar
                data={{
                  labels: ['BLEU', 'ROUGE', 'Factual', 'Semantic', 'Quality', 'Overall'],
                  datasets: [{
                    label: 'Performance Metrics',
                    data: [
                      (metrics.bleu_score || 0) * 100,
                      (metrics.rouge_score || 0) * 100,
                      (metrics.factual_consistency || 0) * 100,
                      (metrics.semantic_similarity || 0) * 100,
                      (metrics.response_quality || 0) * 100,
                      (metrics.overall_score || 0) * 100
                    ],
                    backgroundColor: 'rgba(74, 158, 255, 0.2)',
                    borderColor: colors.accent,
                    borderWidth: 2,
                    pointBackgroundColor: colors.accent,
                    pointBorderColor: colors.textPrimary,
                    pointHoverBackgroundColor: colors.textPrimary,
                    pointHoverBorderColor: colors.accent
                  }]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: true,
                      labels: { color: colors.textPrimary, font: { size: 11 } }
                    },
                    title: {
                      display: false
                    }
                  },
                  scales: {
                    r: {
                      beginAtZero: true,
                      max: 100,
                      ticks: {
                        color: colors.textSecondary,
                        font: { size: 10 },
                        stepSize: 20
                      },
                      grid: {
                        color: 'rgba(255,255,255,0.05)'
                      },
                      pointLabels: {
                        color: colors.textPrimary,
                        font: { size: 11 }
                      }
                    }
                  }
                }}
              />
            </div>
            
            {/* Metric Cards */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <div style={{ padding:16, background: colors.bgSecondary, borderRadius:8, border: `1px solid ${colors.border}` }}>
                <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>Overall Score</div>
                <div style={{ color: colors.textPrimary, fontSize:24, fontWeight:"700" }}>
                  {(metrics.overall_score * 100 || 0).toFixed(1)}%
                </div>
              </div>
              <div style={{ padding:16, background: colors.bgSecondary, borderRadius:8, border: `1px solid ${colors.border}` }}>
                <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>Factual Consistency</div>
                <div style={{ color: colors.textPrimary, fontSize:24, fontWeight:"700" }}>
                  {(metrics.factual_consistency * 100 || 0).toFixed(1)}%
                </div>
              </div>
              <div style={{ padding:16, background: colors.bgSecondary, borderRadius:8, border: `1px solid ${colors.border}` }}>
                <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>Semantic Similarity</div>
                <div style={{ color: colors.textPrimary, fontSize:24, fontWeight:"700" }}>
                  {(metrics.semantic_similarity * 100 || 0).toFixed(1)}%
                </div>
              </div>
              <div style={{ padding:16, background: colors.bgSecondary, borderRadius:8, border: `1px solid ${colors.border}` }}>
                <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>Response Quality</div>
                <div style={{ color: colors.textPrimary, fontSize:24, fontWeight:"700" }}>
                  {(metrics.response_quality * 100 || 0).toFixed(1)}%
                </div>
              </div>
              <div style={{ padding:16, background: colors.bgSecondary, borderRadius:8, border: `1px solid ${colors.border}` }}>
                <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>BLEU Score</div>
                <div style={{ color: colors.textPrimary, fontSize:24, fontWeight:"700" }}>
                  {(metrics.bleu_score * 100 || 0).toFixed(1)}%
                </div>
              </div>
              <div style={{ padding:16, background: colors.bgSecondary, borderRadius:8, border: `1px solid ${colors.border}` }}>
                <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>ROUGE Score</div>
                <div style={{ color: colors.textPrimary, fontSize:24, fontWeight:"700" }}>
                  {(metrics.rouge_score * 100 || 0).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Knowledge Management Component
function KnowledgeManagement({ user }) {
  const [fact, setFact] = useState("");
  const [source, setSource] = useState("");
  const [msg, setMsg] = useState("");
  const [analytics, setAnalytics] = useState(null);

  async function addFact() {
    if (!user) {
      setMsg("Access denied. Please sign in as a verified legal professional to add facts.");
      return;
    }
    try {
      const res = await api.post("/api/legal/add-fact", { fact, source });
      setMsg(res.data.message || "Fact added successfully");
      setFact("");
      setSource("");
      fetchAnalytics();
    } catch(e) {
      setMsg(e.response?.data?.error || e.message);
    }
  }

  async function fetchAnalytics() {
    try {
      const res = await api.get("/api/legal/analytics");
      setAnalytics(res.data);
    } catch(e) {
      console.error("Analytics error:", e);
    }
  }

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div style={{ padding:32, background: colors.bgPrimary, minHeight:"100vh", color: colors.textPrimary }}>
      <h1 style={{ color: colors.textPrimary, marginBottom:32, fontSize:32, fontWeight:"700", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif", letterSpacing: "0.5px" }}>Knowledge Management</h1>
      
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <h3 style={{ color: colors.textPrimary, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>ADD LEGAL PROVISIONS</h3>
          <textarea 
            value={fact}
            onChange={(e)=>setFact(e.target.value)}
            placeholder="Legal Fact"
            rows={6}
            style={{ 
              width:"100%", 
              padding:18, 
              fontSize:15, 
              borderRadius:12, 
              border:`2px solid ${colors.border}`, 
              background: colors.bgCard, 
              color: colors.textPrimary, 
              marginBottom:16,
              fontFamily: "inherit",
              resize: "vertical",
              lineHeight: 1.6,
              boxSizing: "border-box"
            }}
          />
          <input 
            value={source}
            onChange={(e)=>setSource(e.target.value)}
            placeholder="Source"
            style={{ 
              width:"100%", 
              padding:18, 
              fontSize:15, 
              borderRadius:12, 
              border:`2px solid ${colors.border}`, 
              background: colors.bgCard, 
              color: colors.textPrimary, 
              marginBottom:16,
              boxSizing: "border-box"
            }}
          />
          <button 
            onClick={addFact}
            style={{ 
              padding:"14px 28px", 
              background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientEnd} 100%)`,
              color: colors.textPrimary, 
              border:"none", 
              borderRadius:12, 
              cursor:"pointer", 
              fontSize:16, 
              fontWeight:"600",
              boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.5)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)"; }}
          >
            Add to Knowledge Base
          </button>
          <div style={{ marginTop:12, color:isErrorMessage(msg) ? colors.danger : colors.success, fontSize:14 }}>{msg}</div>
        </div>
        
        <div>
          <h3 style={{ color: colors.textPrimary, marginBottom:12, fontSize:17, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>SYSTEM ANALYTICS</h3>
          <div style={{ 
            padding:24, 
            background: colors.bgCard, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`, 
            color: colors.textPrimary,
            marginBottom:12
          }}>
            {analytics ? (
              <div style={{ display:"grid", gap:12 }}>
                <div style={{ padding:12, background: colors.bgSecondary, borderRadius:8 }}>
                  <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>Queries Processed</div>
                  <div style={{ color: colors.textPrimary, fontSize:20, fontWeight:"700" }}>{analytics.total_queries_processed}</div>
                </div>
                <div style={{ padding:12, background: colors.bgSecondary, borderRadius:8 }}>
                  <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>Average Confidence</div>
                  <div style={{ color: colors.textPrimary, fontSize:20, fontWeight:"700" }}>
                    {(analytics.average_confidence * 100 || 0).toFixed(1)}%
                  </div>
                </div>
                <div style={{ padding:12, background: colors.bgSecondary, borderRadius:8 }}>
                  <div style={{ color: colors.textSecondary, fontSize:12, marginBottom:4 }}>System Status</div>
                  <div style={{ color: colors.success, fontSize:14, fontWeight:"600" }}>{analytics.system_uptime}</div>
                </div>
              </div>
            ) : (
              <p style={{ color: colors.textSecondary }}>Loading analytics...</p>
            )}
          </div>
          <button 
            onClick={fetchAnalytics}
            style={{ 
              padding:"12px 24px", 
              background: colors.bgCard, 
              color: colors.textPrimary, 
              border:`1px solid ${colors.border}`, 
              borderRadius:12, 
              cursor:"pointer",
              fontSize:14,
              fontWeight:"500",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.target.style.background = colors.bgHover; }}
            onMouseLeave={(e) => { e.target.style.background = colors.bgCard; }}
          >
            Refresh Analytics
          </button>
        </div>
      </div>
    </div>
  );
}

// XAI Documentation Component
function XAIDocumentation() {
  return (
    <div style={{ padding:32, background: colors.bgPrimary, minHeight:"100vh", color: colors.textPrimary }}>
      <h1 style={{ color: colors.textPrimary, marginBottom:32, fontSize:32, fontWeight:"700", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif", letterSpacing: "0.5px" }}>XAI Documentation</h1>
      
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <div style={{ padding:32, background: colors.bgCard, borderRadius:12, border:`2px solid ${colors.border}`, marginBottom:24 }}>
          <h2 style={{ color: colors.textPrimary, marginBottom:20, fontSize:24, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>Explainable AI (XAI) Features</h2>
          
          <div style={{ marginBottom:32 }}>
            <h3 style={{ color: colors.accent, marginTop:24, marginBottom:12, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>SHAP (SHapley Additive exPlanations)</h3>
            <p style={{ color: colors.textSecondary, lineHeight:1.8, fontSize:15 }}>
              <strong style={{ color: colors.textPrimary }}>Purpose:</strong> Feature importance analysis<br/>
              <strong style={{ color: colors.textPrimary }}>How it works:</strong><br/>
              - Calculates contribution of each word to final confidence score<br/>
              - Shows which words increase/decrease legal confidence<br/>
              - Provides mathematical foundation for interpretability
            </p>
          </div>
          
          <div style={{ marginBottom:32 }}>
            <h3 style={{ color: colors.accent, marginTop:24, marginBottom:12, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>LIME (Local Interpretable Model-agnostic Explanations)</h3>
            <p style={{ color: colors.textSecondary, lineHeight:1.8, fontSize:15 }}>
              <strong style={{ color: colors.textPrimary }}>Purpose:</strong> Local interpretability<br/>
              <strong style={{ color: colors.textPrimary }}>How it works:</strong><br/>
              - Creates local surrogate models around each prediction<br/>
              - Identifies key phrases affecting confidence<br/>
              - Explains why specific legal provisions were matched
            </p>
      </div>
          
          <div>
            <h3 style={{ color: colors.accent, marginTop:24, marginBottom:12, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>Combined XAI Benefits</h3>
            <ul style={{ color: colors.textSecondary, lineHeight:2, fontSize:15, paddingLeft:20 }}>
              <li><strong style={{ color: colors.textPrimary }}>Transparency:</strong> Understand AI decision-making process</li>
              <li><strong style={{ color: colors.textPrimary }}>Trust:</strong> Verify legal reasoning behind responses</li>
              <li><strong style={{ color: colors.textPrimary }}>Debugging:</strong> Identify issues in legal matching</li>
              <li><strong style={{ color: colors.textPrimary }}>Improvement:</strong> Enhance knowledge base based on insights</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// Login / Signup Component
function Login({ onAuth }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [bar, setBar] = useState("");
  const [msg, setMsg] = useState("");

  async function signup() {
    try {
      const formData = new FormData();
      formData.append('fullName', name);
      formData.append('email', email);
      formData.append('barNumber', bar);
      formData.append('password', pw);
      
      const res = await api.post("/api/auth/signup", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMsg(res.data.message || "Signup request submitted. Pending admin verification.");
    } catch(e) {
      setMsg(e.response?.data?.error || e.message);
    }
  }

  async function signin() {
    try {
      const res = await api.post("/api/auth/login", { email, password: pw });
      if (res.data.verified) {
        onAuth({ 
          token: res.data.token, 
          name: res.data.user?.fullName || email, 
          email: res.data.user?.email || email 
        });
      } else {
        setMsg(res.data.message || "User not yet approved by admin");
      }
    } catch(e) {
      setMsg(e.response?.data?.error || e.message);
    }
  }

  return (
    <div style={{ padding:32, background: colors.bgPrimary, minHeight:"100vh", color: colors.textPrimary }}>
      <h2 style={{ color: colors.textPrimary, marginBottom:32, fontSize:26, fontWeight:"700", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
        Sign In / Sign Up
      </h2>
      <div style={{ display:"grid", gap:16, maxWidth:500 }}>
        <input 
          placeholder="Full name (signup)" 
          value={name} 
          onChange={(e)=>setName(e.target.value)}
          style={{ 
            padding:18, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`, 
            background: colors.bgCard, 
            color: colors.textPrimary,
            fontSize:15,
            boxSizing: "border-box"
          }}
        />
        <input 
          placeholder="Professional email" 
          value={email} 
          onChange={(e)=>setEmail(e.target.value)}
          style={{ 
            padding:18, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`, 
            background: colors.bgCard, 
            color: colors.textPrimary,
            fontSize:15,
            boxSizing: "border-box"
          }}
        />
        <input 
          placeholder="Bar reg no (signup)" 
          value={bar} 
          onChange={(e)=>setBar(e.target.value)}
          style={{ 
            padding:18, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`, 
            background: colors.bgCard, 
            color: colors.textPrimary,
            fontSize:15,
            boxSizing: "border-box"
          }}
        />
        <input 
          placeholder="Password" 
          type="password" 
          value={pw} 
          onChange={(e)=>setPw(e.target.value)}
          style={{ 
            padding:18, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`, 
            background: colors.bgCard, 
            color: colors.textPrimary,
            fontSize:15,
            boxSizing: "border-box"
          }}
        />
        <div style={{ display:"flex", gap:12 }}>
          <button 
            onClick={signin}
            style={{ 
              flex:1, 
              padding:14, 
              background: colors.bgCard, 
              color: colors.textPrimary, 
              border:`2px solid ${colors.border}`, 
              borderRadius:12, 
              cursor:"pointer",
              fontSize:14,
              fontWeight:"500",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.target.style.background = colors.bgHover; }}
            onMouseLeave={(e) => { e.target.style.background = colors.bgCard; }}
          >
            Sign In
          </button>
          <button 
            onClick={signup}
            style={{ 
              flex:1, 
              padding:14, 
              background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientEnd} 100%)`,
              color: colors.textPrimary, 
              border:"none", 
              borderRadius:12, 
              cursor:"pointer",
              fontSize:14,
              fontWeight:"600",
              boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.5)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)"; }}
          >
            Sign Up (request)
          </button>
      </div>
        <div style={{ 
          color: isErrorMessage(msg) ? colors.danger : colors.success, 
          fontSize:14,
          padding:12,
          background: isErrorMessage(msg) ? "rgba(248, 113, 113, 0.1)" : "rgba(74, 222, 128, 0.1)",
          borderRadius:8
        }}>
          {msg}
        </div>
      </div>
    </div>
  );
}

// Signin/Signup Popup Modal Component
function AuthModal({ isOpen, onClose, onAuth, onSkip }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [bar, setBar] = useState("");
  const [msg, setMsg] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [userType, setUserType] = useState("user"); // 'user' or 'professional'

  if (!isOpen) return null;

  async function signup() {
    try {
      const formData = new FormData();
      formData.append('fullName', name);
      formData.append('email', email);
      formData.append('password', pw);
      formData.append('userType', userType);
      
      // Only add barNumber for professionals
      if (userType === 'professional') {
        formData.append('barNumber', bar);
      }
      
      const res = await api.post("/api/auth/signup", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (res.data.verified) {
        // User signup - auto verified
        setMsg("Signup successful! You can now sign in.");
        setTimeout(() => {
          onClose();
          setIsSignup(false);
          setEmail("");
          setPw("");
          setName("");
          setBar("");
        }, 2000);
      } else {
        // Professional signup - needs approval
        setMsg("Signup request submitted. Pending admin verification.");
        setTimeout(() => {
          onClose();
          onSkip();
        }, 2000);
      }
    } catch(e) {
      setMsg(e.response?.data?.error || e.message);
    }
  }

  async function signin() {
    try {
      const res = await api.post("/api/auth/login", { email, password: pw });
      if (res.data.verified) {
        onAuth({ 
          token: res.data.token, 
          name: res.data.user?.fullName || email, 
          email: res.data.user?.email || email 
        });
        onClose();
      } else {
        setMsg(res.data.message || "User not yet approved by admin");
      }
    } catch(e) {
      setMsg(e.response?.data?.error || e.message);
    }
  }

  return (
    <div 
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        animation: "fadeIn 0.3s ease-in"
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        style={{
          background: colors.bgCard,
          borderRadius: 16,
          padding: 32,
          maxWidth: 450,
          width: "90%",
          maxHeight: "90vh",
          overflowY: "auto",
          border: `2px solid ${colors.border}`,
          boxShadow: `0 20px 60px rgba(0, 0, 0, 0.5)`,
          animation: "slideUp 0.3s ease-out"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ 
            color: colors.textPrimary, 
            fontSize: 26, 
            fontWeight: "700",
            margin: 0,
            fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif"
          }}>
            {isSignup ? "Sign Up" : "Sign In"}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: colors.textSecondary,
              fontSize: 28,
              cursor: "pointer",
              padding: 0,
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 4,
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.target.style.background = colors.bgSecondary;
              e.target.style.color = colors.textPrimary;
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = colors.textSecondary;
            }}
          >
            ×
          </button>
        </div>

        {/* User Type Selection */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          <button
            onClick={() => setUserType("user")}
            style={{
              flex: 1,
              padding: 12,
              background: userType === "user" ? colors.accent : colors.bgSecondary,
              color: colors.textPrimary,
              border: `1px solid ${colors.border}`,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: userType === "user" ? "600" : "400",
              transition: "all 0.2s"
            }}
          >
            👤 User
          </button>
          <button
            onClick={() => setUserType("professional")}
            style={{
              flex: 1,
              padding: 12,
              background: userType === "professional" ? colors.accent : colors.bgSecondary,
              color: colors.textPrimary,
              border: `1px solid ${colors.border}`,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: userType === "professional" ? "600" : "400",
              transition: "all 0.2s"
            }}
          >
          Professional
          </button>
      </div>

        {/* Sign In / Sign Up Toggle */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
          <button
            onClick={() => setIsSignup(false)}
            style={{
              flex: 1,
              padding: 12,
              background: !isSignup ? colors.accent : colors.bgSecondary,
              color: colors.textPrimary,
              border: `1px solid ${colors.border}`,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: !isSignup ? "600" : "400",
              transition: "all 0.2s"
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignup(true)}
            style={{
              flex: 1,
              padding: 12,
              background: isSignup ? colors.accent : colors.bgSecondary,
              color: colors.textPrimary,
              border: `1px solid ${colors.border}`,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: isSignup ? "600" : "400",
              transition: "all 0.2s"
            }}
          >
            Sign Up
          </button>
        </div>

        <div style={{ display: "grid", gap: 16 }}>
          {isSignup && (
            <input 
              placeholder="Full Name" 
              value={name} 
              onChange={(e)=>setName(e.target.value)}
              style={{ 
                padding: 18, 
                borderRadius: 12, 
                border: `2px solid ${colors.border}`, 
                background: colors.bgSecondary, 
                color: colors.textPrimary,
                fontSize: 15,
                boxSizing: "border-box"
              }}
            />
          )}
          {isSignup && userType === "professional" && (
            <input 
              placeholder="Bar Registration Number *" 
              value={bar} 
              onChange={(e)=>setBar(e.target.value)}
              style={{ 
                padding: 18, 
                borderRadius: 12, 
                border: `2px solid ${colors.border}`, 
                background: colors.bgSecondary, 
                color: colors.textPrimary,
                fontSize: 15,
                boxSizing: "border-box"
              }}
            />
          )}
          <input 
            placeholder="Email" 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)}
            style={{ 
              padding: 18, 
              borderRadius: 12, 
              border: `2px solid ${colors.border}`, 
              background: colors.bgSecondary, 
              color: colors.textPrimary,
              fontSize: 15,
              boxSizing: "border-box"
            }}
          />
          <input 
            placeholder="Password" 
            type="password" 
            value={pw} 
            onChange={(e)=>setPw(e.target.value)}
            style={{ 
              padding: 18, 
              borderRadius: 12, 
              border: `2px solid ${colors.border}`, 
              background: colors.bgSecondary, 
              color: colors.textPrimary,
              fontSize: 15,
              boxSizing: "border-box"
            }}
          />
          
          <button 
            onClick={isSignup ? signup : signin}
            style={{ 
              padding: 18, 
              background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientEnd} 100%)`,
              color: colors.textPrimary, 
              border: "none", 
              borderRadius: 12, 
              cursor: "pointer",
              fontSize: 16,
              fontWeight: "600",
              boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              transition: "all 0.2s",
              marginTop: 8
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)";
            }}
          >
            {isSignup ? (userType === "user" ? "Sign Up" : "Request Sign Up") : "Sign In"}
          </button>

          <button
            onClick={() => {
              onClose();
              onSkip();
            }}
            style={{
              padding: 12,
              background: "transparent",
              color: colors.textSecondary,
              border: `1px solid ${colors.border}`,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.target.style.background = colors.bgSecondary;
              e.target.style.color = colors.textPrimary;
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = colors.textSecondary;
            }}
          >
            Continue as Guest
          </button>

          {msg && (
            <div style={{ 
              padding: 12, 
              background: isErrorMessage(msg) ? "rgba(248, 113, 113, 0.1)" : "rgba(74, 222, 128, 0.1)",
              borderRadius: 8,
              color: isErrorMessage(msg) ? colors.danger : colors.success,
              fontSize: 14,
              marginTop: 8
            }}>
              {msg}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

// Landing Page Component
function LandingPage({ onGetStarted, onAuth }) {
  const [tagline, setTagline] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const fullTagline = "Empowering Everyone with AI-Driven Legal Insights";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullTagline.length) {
        setTagline(fullTagline.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${colors.bgPrimary} 0%, ${colors.bgSecondary} 100%)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Animated background elements */}
        <div style={{
          position: "absolute",
          width: "200%",
          height: "200%",
          background: `radial-gradient(circle, ${colors.accent}20 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
          animation: "float 20s infinite linear",
          opacity: 0.3
        }} />
        
        <div style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "40px"
        }}>
          {/* Logo */}
          <h1 style={{
            fontSize: "72px",
            fontFamily: "'Grained', 'Segoe UI', 'Roboto', 'Arial', sans-serif",
            fontWeight: "700",
            color: colors.textPrimary,
            marginBottom: "24px",
            textShadow: `0 0 40px ${colors.accent}, 0 0 80px ${colors.accent}`,
            animation: "glow 2s ease-in-out infinite alternate",
            letterSpacing: "3px"
          }}>
            Legit AI
          </h1>
          
          {/* Tagline with typing effect */}
          <div style={{
            minHeight: "40px",
            marginBottom: "48px"
          }}>
            <p style={{
              fontSize: "24px",
              color: colors.textSecondary,
              fontStyle: "italic",
              letterSpacing: "1px",
              borderRight: "2px solid",
              borderColor: colors.accent,
              display: "inline-block",
              paddingRight: "8px",
              animation: "blink 1s infinite"
            }}>
              {tagline}
            </p>
          </div>
          
          {/* Get Started Button */}
          <button
            onClick={() => setShowAuthModal(true)}
            style={{
              padding: "18px 48px",
              fontSize: "20px",
              fontWeight: "600",
              background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientEnd} 100%)`,
              color: colors.textPrimary,
              border: "none",
              borderRadius: "16px",
              cursor: "pointer",
              boxShadow: `0 8px 24px rgba(102, 126, 234, 0.5), 0 0 40px ${colors.accent}40`,
              transition: "all 0.3s",
              textTransform: "uppercase",
              letterSpacing: "2px"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-4px) scale(1.05)";
              e.target.style.boxShadow = `0 12px 32px rgba(102, 126, 234, 0.6), 0 0 60px ${colors.accent}60`;
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0) scale(1)";
              e.target.style.boxShadow = `0 8px 24px rgba(102, 126, 234, 0.5), 0 0 40px ${colors.accent}40`;
            }}
          >
            Get Started →
          </button>
        </div>
        
        <style>{`
          @keyframes glow {
            from {
              text-shadow: 0 0 40px ${colors.accent}, 0 0 80px ${colors.accent};
            }
            to {
              text-shadow: 0 0 60px ${colors.accent}, 0 0 120px ${colors.accent};
            }
          }
          @keyframes blink {
            0%, 50% { border-color: ${colors.accent}; }
            51%, 100% { border-color: transparent; }
          }
          @keyframes float {
            0% { transform: translate(0, 0); }
            100% { transform: translate(-50px, -50px); }
          }
        `}</style>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuth={onAuth}
        onSkip={onGetStarted}
      />
    </>
  );
}

// Admin Panel Component - Admin Only Access
function AdminPanel({ isAdmin, setIsAdmin, onAdminSecretChange }) {
  const [adminSecret, setAdminSecret] = useState("");
  const [emailToApprove, setEmailToApprove] = useState("");
  const [msg, setMsg] = useState("");
  const [pendingUsers, setPendingUsers] = useState([]);
  const [storedAdminSecret, setStoredAdminSecret] = useState("");

  async function authenticateAdmin() {
    if (!adminSecret) {
      setMsg("Please enter admin password");
      return;
    }
    // Simple admin check - in production, use proper JWT/admin role
    if (adminSecret === "121212" || adminSecret === "131313") {
      setIsAdmin(true);
      setStoredAdminSecret(adminSecret);
      setMsg("Admin authenticated successfully");
      if (onAdminSecretChange) {
        onAdminSecretChange(adminSecret);
      }
      // Fetch pending users after authentication
      await fetchPendingUsers(adminSecret);
    } else {
      setMsg("Invalid admin password");
    }
  }

  async function fetchPendingUsers(secret = null) {
    try {
      const secretToUse = secret || storedAdminSecret || adminSecret || "121212";
      const res = await api.get(`/api/auth/admin/pending?adminId=admin&adminPassword=${secretToUse}`);
      if (res.data.ok) {
        const users = res.data.pendingUsers || [];
        console.log(`Fetched ${users.length} pending users:`, users);
        setPendingUsers(users);
      } else {
        console.warn("Failed to fetch pending users:", res.data);
        setPendingUsers([]);
      }
    } catch(e) {
      console.error("Error fetching pending users:", e);
      setPendingUsers([]);
    }
  }

  // Fetch pending users when admin is authenticated
  useEffect(() => {
    if (isAdmin && storedAdminSecret) {
      fetchPendingUsers();
      // Set up auto-refresh every 5 seconds
      const interval = setInterval(() => {
        fetchPendingUsers();
      }, 5000);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, storedAdminSecret]);

  async function approve(email = null) {
    if (!isAdmin) {
      setMsg("Please authenticate as admin first");
      return;
    }
    try {
      const emailToUse = email || emailToApprove;
      const secretToUse = storedAdminSecret || adminSecret || "121212";
      const res = await api.post("/api/auth/admin/approve", {
        adminId: "admin",
        adminPassword: secretToUse,
        email: emailToUse
      });
      setMsg(res.data.message || "User approved successfully");
      setEmailToApprove("");
      // Refresh pending users list after a short delay
      setTimeout(() => {
        fetchPendingUsers();
      }, 500);
    } catch(e) {
      setMsg(e.response?.data?.error || e.message);
    }
  }

  if (!isAdmin) {
  return (
      <div style={{ padding:32, background: colors.bgPrimary, minHeight:"100vh", color: colors.textPrimary }}>
        <h2 style={{ color: colors.textPrimary, marginBottom:24, fontSize:26, fontWeight:"700", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
          Admin Panel - Authentication Required
        </h2>
        <div style={{ maxWidth:500 }}>
          <div style={{ 
            padding:24, 
            background: colors.bgCard, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`,
            marginBottom:16
          }}>
            <p style={{ color: colors.textSecondary, marginBottom:20 }}>
              This page is restricted to administrators only. Please enter the admin password to continue.
            </p>
            <input 
              placeholder="Admin Password" 
              type="password"
              value={adminSecret} 
              onChange={(e)=>setAdminSecret(e.target.value)}
              onKeyPress={(e) => { if (e.key === 'Enter') authenticateAdmin(); }}
              style={{ 
                width:"100%",
                padding:18, 
                borderRadius:12, 
                border:`2px solid ${colors.border}`, 
                background: colors.bgSecondary, 
                color: colors.textPrimary,
                fontSize:15,
                marginBottom:16,
                boxSizing: "border-box"
              }}
            />
            <button 
              onClick={authenticateAdmin}
              style={{ 
                width:"100%",
                padding:14, 
                background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientEnd} 100%)`,
                color: colors.textPrimary, 
                border:"none", 
                borderRadius:12, 
                cursor:"pointer", 
                fontWeight:"600",
                fontSize:14,
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.5)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)"; }}
            >
              Authenticate as Admin
            </button>
      </div>
          {msg && (
            <div style={{ 
              padding:16, 
              background: isErrorMessage(msg) ? "rgba(248, 113, 113, 0.1)" : "rgba(74, 222, 128, 0.1)",
              borderRadius:12,
              color: isErrorMessage(msg) ? colors.danger : colors.success,
              fontSize:14
            }}>
              {msg}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding:32, background: colors.bgPrimary, minHeight:"100vh", color: colors.textPrimary }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:32 }}>
        <h2 style={{ color: colors.textPrimary, fontSize:26, fontWeight:"700", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
          Admin Panel - Approve Pending Signups
        </h2>
        <button 
          onClick={() => setIsAdmin(false)}
          style={{ 
            padding:"10px 20px", 
            background: colors.bgCard, 
            color: colors.textPrimary, 
            border:`1px solid ${colors.border}`, 
            borderRadius:8, 
            cursor:"pointer",
            fontSize:13,
            transition: "all 0.2s"
          }}
          onMouseEnter={(e) => { e.target.style.background = colors.bgHover; }}
          onMouseLeave={(e) => { e.target.style.background = colors.bgCard; }}
        >
          Sign Out Admin
        </button>
      </div>
      
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
            <h3 style={{ color: colors.textPrimary, marginBottom:16, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
            Approve User
          </h3>
          <div style={{ 
            padding:24, 
            background: colors.bgCard, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`
          }}>
            <input 
              placeholder="Email to Approve" 
              value={emailToApprove} 
              onChange={(e)=>setEmailToApprove(e.target.value)}
              style={{ 
                width:"100%",
                padding:18, 
                borderRadius:12, 
                border:`2px solid ${colors.border}`, 
                background: colors.bgSecondary, 
                color: colors.textPrimary,
                fontSize:15,
                marginBottom:16,
                boxSizing: "border-box"
              }}
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (emailToApprove) {
                  approve(emailToApprove);
                }
              }}
              style={{
                width:"100%",
                padding:14, 
                background: colors.success, 
                color: colors.bgPrimary, 
                border:"none", 
                borderRadius:12, 
                cursor:"pointer", 
                fontWeight:"600",
                fontSize:14,
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => { e.target.style.background = "#22c55e"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.target.style.background = colors.success; e.target.style.transform = "translateY(0)"; }}
            >
              Approve Professional
            </button>
            {msg && (
              <div style={{ 
                marginTop:16,
                padding:12, 
                background: isErrorMessage(msg) ? "rgba(248, 113, 113, 0.1)" : "rgba(74, 222, 128, 0.1)",
                borderRadius:8,
                color: isErrorMessage(msg) ? colors.danger : colors.success,
                fontSize:14
              }}>
                {msg}
              </div>
            )}
          </div>
        </div>
        
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <h3 style={{ color: colors.textPrimary, fontSize:19, fontWeight:"600", fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif" }}>
              Pending Signups ({pendingUsers.length})
            </h3>
            <button
              onClick={() => fetchPendingUsers()}
              style={{
                padding:"8px 16px",
                background: colors.bgCard,
                color: colors.textPrimary,
                border:`1px solid ${colors.border}`,
                borderRadius:8,
                cursor:"pointer",
                fontSize:13,
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => { e.target.style.background = colors.bgHover; }}
              onMouseLeave={(e) => { e.target.style.background = colors.bgCard; }}
            >
              Refresh
            </button>
          </div>
          <div style={{ 
            padding:24, 
            background: colors.bgCard, 
            borderRadius:12, 
            border:`2px solid ${colors.border}`,
            maxHeight:500,
            overflowY:"auto"
          }}>
            {pendingUsers.length === 0 ? (
              <p style={{ color: colors.textSecondary, fontSize:14, textAlign:"center", padding:20 }}>
                No pending signup requests.
              </p>
            ) : (
              <div style={{ display:"grid", gap:12 }}>
                {pendingUsers.map((user) => (
                  <div
                    key={user.id}
                    style={{
                      padding:16,
                      background: colors.bgSecondary,
                      borderRadius:8,
                      border:`1px solid ${colors.border}`,
                      cursor:"pointer",
                      transition: "all 0.2s"
                    }}
                    onMouseEnter={(e) => { e.target.style.background = colors.bgHover; }}
                    onMouseLeave={(e) => { e.target.style.background = colors.bgSecondary; }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      approve(user.email);
                    }}
                  >
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:8 }}>
                      <div style={{ flex:1 }}>
                        <div style={{ color: colors.textPrimary, fontSize:15, fontWeight:"600", marginBottom:4 }}>
                          {user.fullName}
                        </div>
                        <div style={{ color: colors.textSecondary, fontSize:13, marginBottom:4 }}>
                          Email: {user.email}
                        </div>
                        <div style={{ color: colors.textSecondary, fontSize:13 }}>
                          Bar Number: {user.barNumber}
                        </div>
                        {user.proofPath && (
                          <div style={{ color: colors.accent, fontSize:12, marginTop:4 }}>
                            Proof uploaded
                          </div>
                        )}
                        <div style={{ color: colors.textSecondary, fontSize:11, marginTop:8 }}>
                          Requested: {new Date(user.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          approve(user.email);
                        }}
                        style={{
                          padding:"8px 16px",
                          background: colors.success,
                          color: colors.bgPrimary,
                          border:"none",
                          borderRadius:6,
                          cursor:"pointer",
                          fontSize:12,
                          fontWeight:"600",
                          transition: "all 0.2s"
                        }}
                        onMouseEnter={(e) => { e.target.style.background = "#22c55e"; e.target.style.transform = "scale(1.05)"; }}
                        onMouseLeave={(e) => { e.target.style.background = colors.success; e.target.style.transform = "scale(1)"; }}
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [page, setPage] = useState("legal-analysis");
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminSecret, setAdminSecret] = useState("");

  useEffect(() => {
    const token = localStorage.getItem('lk_token');
    if (token) {
      // In a real app, verify token with backend
      setUser({ token, name: "User", email: "user@example.com" });
    }
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.cdnfonts.com/css/grained';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  function onGetStarted() {
    setShowLanding(false);
  }

  function onLogoClick() {
    setShowLanding(true);
  }

  function onAuth(info) {
    setUser({name: info.name || "User", email: info.email, token: info.token });
    if (info.token) {
      localStorage.setItem('lk_token', info.token);
    }
    setPage("legal-analysis");
    setShowLanding(false);
  }

  function signout() {
    setUser(null);
    setIsAdmin(false);
    setAdminSecret("");
    localStorage.removeItem('lk_token');
  }

  if (showLanding) {
    return <LandingPage onGetStarted={onGetStarted} onAuth={onAuth} />;
  }

  return (
    <div style={{ minHeight:"100vh", background: colors.bgPrimary, transition: "opacity 0.5s" }}>
      <Nav 
        page={page} 
        setPage={setPage} 
        user={user} 
        onSignOut={signout} 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin}
        onLogoClick={onLogoClick}
      />
      {page === "login" && <Login onAuth={onAuth} />}
      {page === "legal-analysis" && <LegalAnalysis />}
      {page === "knowledge" && <KnowledgeManagement user={user} />}
      {page === "xai-docs" && <XAIDocumentation />}
      {page === "admin" && <AdminPanel isAdmin={isAdmin} setIsAdmin={setIsAdmin} onAdminSecretChange={setAdminSecret} />}
      <div style={{ 
        textAlign:"center", 
        color: colors.textSecondary, 
        padding:24, 
        background: colors.bgSecondary,
        borderTop: `1px solid ${colors.border}`
      }}>
        <div style={{ marginBottom: 8 }}>Legit AI — Legal AI Assistant with SHAP & LIME</div>
        <div style={{
          fontSize: 12,
          color: colors.textSecondary,
          fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif"
        }}>
          © Firas
        </div>
      </div>
    </div>
  );
}
