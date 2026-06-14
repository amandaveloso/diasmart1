import React, { useState } from 'react';
import { 
  Activity, BookOpen, CheckCircle, AlertTriangle, 
  ChevronRight, RefreshCw, Award, Target, HelpCircle 
} from 'lucide-react';

// Cenários do Teste Clínico Dinâmico
const quizScenarios = [
  {
    id: 1,
    title: "O Dilema do Café da Manhã 'Saudável'",
    description: "Você está buscando emagrecer e quer manter a glicemia reta logo cedo. Qual destas opções traz o melhor balanço metabólico para o DM1?",
    options: [
      { 
        id: 'a', 
        text: "Tapioca com manteiga e um copo de suco de laranja natural.", 
        isCorrect: false, 
        feedback: "Cuidado! A tapioca tem um índice glicêmico altíssimo e o suco de laranja perdeu as fibras da fruta, entregando frutose livre de rápida absorção. Isso gera um pico glicêmico violento, exigindo muita insulina (o que dificulta o emagrecimento)." 
      },
      { 
        id: 'b', 
        text: "Ovos mexidos com duas colheres de sementes de chia e meio abacate salpicado com cacau puro.", 
        isCorrect: true, 
        feedback: "Excelente! Esta combinação foca em proteínas de alto valor biológico e gorduras monoinsaturadas com fibras (chia e abacate). A velocidade de esvaziamento gástrico fica lenta, a glicemia permanece estável e você ativa hormônios da saciedade como o GLP-1." 
      },
      { 
        id: 'c', 
        text: "Iogurte desnatado 0% gordura com granola tradicional e uma banana picada.", 
        isCorrect: false, 
        feedback: "Pegadinha clássica! O iogurte 0% perde gorduras que lentificariam a digestão, a granola tradicional costuma ser rica em xaropes/açúcares escondidos e a banana traz carboidrato rápido. Muita carga glicêmica junta." 
      }
    ],
    category: "carboidratos"
  },
  {
    id: 2,
    title: "O Lanche da Tarde Estratégico",
    description: "Bateu aquela fome às 16h. Você precisa de algo prático, que sustente e não sabote a queima de gordura nem exija correções drásticas de insulina rápida.",
    options: [
      { 
        id: 'a', 
        text: "Uma barra de cereal 'diet' de marcas comerciais tradicionais.", 
        isCorrect: false, 
        feedback: "Barras de cereal costumam ser puro amido e carboidrato de alto índice glicêmico disfarçados, mesmo sendo diet. Saciedade quase nula e risco de rebote proteico/glicêmico." 
      },
      { 
        id: 'b', 
        text: "Um punhado (30g) de castanhas de caju e uma maçã com casca.", 
        isCorrect: false, 
        feedback: "Não é terrível, mas a castanha de caju tem mais carboidratos que outras oleaginosas. Para quem quer emagrecer com DM1, faltou uma base proteica mais sólida aqui para segurar o impacto da maçã." 
      },
      { 
        id: 'c', 
        text: "Um scoop de Whey Protein batido com água, canela e uma colher de farelo de aveia.", 
        isCorrect: true, 
        feedback: "Perfeito! O Whey fornece o aporte de aminoácidos necessário para preservar massa magra durante o emagrecimento, e as betaglucanas (fibras solúveis) do farelo de aveia criam um gel no estômago, estendendo a estabilidade glicêmica." 
      }
    ],
    category: "proteinas"
  },
  {
    id: 3,
    title: "O Jantar Estimulador de Glucagon",
    description: "Para emagrecer dormindo com segurança, precisamos otimizar a liberação de glucagon (hormônio que queima gordura) sem causar hipoglicemia noturna.",
    options: [
      { 
        id: 'a', 
        text: "Uma sopa batida de legumes (batata, cenoura e mandioquinha) com frango desfiado.", 
        isCorrect: false, 
        feedback: "Alimentos muito cozidos e batidos viram quase um 'soro glicosado' no intestino de rápida absorção, mesmo sendo legumes saudáveis. A batata e a mandioquinha elevam a glicemia rapidamente na primeira metade da noite." 
      },
      { 
        id: 'b', 
        text: "Posta de salmão (ou filé de tilápia) grelhado, acompanhado de brócolis e couve-flor refogados no azeite de oliva e alho.", 
        isCorrect: true, 
        feedback: "Fantástico! Baixíssima carga glicêmica, alta densidade nutricional e rica em micronutrientes. As fibras dos vegetais crucíferos alimentam a microbiota boa, enquanto as proteínas e gorduras do peixe evitam picos e quedas bruscas de madrugada." 
      },
      { 
        id: 'c', 
        text: "Salada de folhas verdes com cubos de tofu e duas fatias de pão integral de fôrma.", 
        isCorrect: false, 
        feedback: "Embora leve, o pão de fôrma (mesmo integral) passa por processos industriais que quebram demais os grãos, agindo rápido no sangue. Para o DM1 em emagrecimento, há opções melhores de carboidratos complexos estruturais." 
      }
    ],
    category: "fibras"
  }
];

// Banco de Alimentos para o Simulador
const foodLibrary = {
  proteinas: [
    { id: 'p1', name: "Ovos Inteiros", protein: 12, fiber: 0, carb: 1, impact: "Excelente estabilizador, digestão lenta." },
    { id: 'p2', name: "Peito de Frango", protein: 30, fiber: 0, carb: 0, impact: "Proteína pura, termogênico alto, ideal para emagrecer." },
    { id: 'p3', name: "Whey Isolado", protein: 25, fiber: 0, carb: 1, impact: "Absorção rápida, excelente pós-treino ou lanche estrutural." },
    { id: 'p4', name: "Queijo Cottage", protein: 11, fiber: 0, carb: 3, impact: "Baixo teor de gordura, rico em caseína (ótimo para a noite)." }
  ],
  fibras: [
    { id: 'f1', name: "Sementes de Chia", protein: 4, fiber: 10, carb: 2, impact: "Cria gel no estômago, atrasa a absorção de glicose." },
    { id: 'f2', name: "Brócolis Vapor", protein: 3, fiber: 4, carb: 4, impact: "Altíssima densidade de nutrientes, calorias quase nulas." },
    { id: 'f3', name: "Farelo de Aveia", protein: 4, fiber: 5, carb: 12, impact: "Rico em betaglucanas, reduz variabilidade glicêmica." },
    { id: 'f4', name: "Espinafre Refogado", protein: 2, fiber: 3, carb: 1, impact: "Rico em magnésio, melhora a sensibilidade à insulina." }
  ],
  carboidratos: [
    { id: 'c1', name: "Abacate (Carbo Bom)", protein: 1, fiber: 6, carb: 2, impact: "Mínimo impacto glicêmico, rico em gordura saudável." },
    { id: 'c2', name: "Batata Doce Cozida", protein: 1, fiber: 3, carb: 20, impact: "Carboidrato complexo. Exige contagem precisa, mas entrega energia linear." },
    { id: 'c3', name: "Arroz Integral", protein: 2, fiber: 2, carb: 23, impact: "Moderado. Melhor se consumido resfriado (amido resistente)." },
    { id: 'c4', name: "Tapioca Pura", protein: 0, fiber: 0, carb: 27, impact: "Alerta! Índice glicêmico muito alto, absorção rápida demais." }
  ]
};

export default function App() {
  // Estados do Quiz
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState({ proteinas: 0, fibras: 0, carboidratos: 0 });
  const [quizFinished, setQuizFinished] = useState(false);

  // Estados do Simulador de Prato
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [auditResult, setAuditResult] = useState(null);

  // Manipulação de respostas do Quiz
  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    if (option.isCorrect) {
      const category = quizScenarios[currentScenario].category;
      setScore(prev => ({ ...prev, [category]: prev[category] + 1 }));
    }
  };

  const handleNextScenario = () => {
    setSelectedOption(null);
    if (currentScenario < quizScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // Manipulação do Simulador de Prato
  const toggleFoodSelection = (food) => {
    if (selectedFoods.find(f => f.id === food.id)) {
      setSelectedFoods(prev => prev.filter(f => f.id !== food.id));
    } else {
      setSelectedFoods(prev => [...prev, food]);
    }
    setAuditResult(null); // Reseta auditoria ao mudar o prato
  };

  const analyzePlateLocally = () => {
    if (selectedFoods.length === 0) return;

    let totalProtein = selectedFoods.reduce((acc, f) => acc + f.protein, 0);
    let totalFiber = selectedFoods.reduce((acc, f) => acc + f.fiber, 0);
    let totalCarb = selectedFoods.reduce((acc, f) => acc + f.carb, 0);
    
    let hasHighGI = selectedFoods.some(f => f.id === 'c4'); // Tapioca
    let hasProteins = selectedFoods.some(f => ['p1', 'p2', 'p3', 'p4'].includes(f.id));
    let hasFibers = selectedFoods.some(f => ['f1', 'f2', 'f3', 'f4'].includes(f.id));

    let status = "good";
    let message = "Seu prato está metabolicamente equilibrado! Excelente estrutura para manter a linha da glicemia reta e prolongar a saciedade.";
    let tips = [];

    if (totalCarb > 30) {
      status = "warning";
      message = "Atenção com a carga total de carboidratos.";
      tips.push("Considere fracionar a porção ou ajustar rigorosamente o fator de sensibilidade do bolo de insulina.");
    }

    if (hasHighGI && !hasFibers && !hasProteins) {
      status = "danger";
      message = "Alerta de Pico Glicêmico Imediato!";
      tips.push("Você selecionou uma fonte de carboidrato isolada e de rápida absorção (como a Tapioca). Adicione fibras estruturais (Chia/Aveia) ou uma proteína forte imediatamente para frear esse pico.");
    } else if (hasHighGI && (hasFibers || hasProteins)) {
      status = "warning";
      message = "Carboidrato rápido amortecido com sucesso.";
      tips.push("A presença de proteínas/fibras vai ajudar a achatar a curva, mas fique de olho no gráfico de tendência do sensor de glicose nas próximas 2 horas.");
    }

    if (totalProtein < 15) {
      tips.push("Aumente o aporte proteico deste prato para blindar a massa magra e disparar a saciedade de longo prazo.");
    }
    if (totalFiber < 5) {
      tips.push("Adicione mais vegetais verdes ou sementes para aumentar o volume e lentificar o esvaziamento gástrico.");
    }

    setAuditResult({
      status,
      message,
      tips,
      totals: { protein: totalProtein, fiber: totalFiber, carb: totalCarb }
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 antialiased font-sans">
      {/* Header do App */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <Activity className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">DiaSmarT1</h1>
              <p className="text-xs text-slate-400 font-medium">Guia Nutricional Dinâmico para DM1</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 text-slate-300">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Foco: Emagrecimento & Glicemia Reta</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* SEÇÃO 1: TESTE CRÍTICO */}
        <section className="bg-slate-800/50 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur shadow-xl">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-semibold text-white">1. Teste de Decisão Nutricional</h2>
          </div>

          {!quizFinished ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Cenário {currentScenario + 1} de {quizScenarios.length}</span>
                <span className="capitalize px-2 py-0.5 bg-slate-800 rounded-md border border-slate-700">
                  Foco: {quizScenarios[currentScenario].category}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-2">
                  {quizScenarios[currentScenario].title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {quizScenarios[currentScenario].description}
                </p>
              </div>

              <div className="space-y-3">
                {quizScenarios[currentScenario].options.map((option) => {
                  let btnStyle = "border-slate-700 hover:bg-slate-700/50 hover:border-slate-600 bg-slate-800/40 text-slate-200";
                  if (selectedOption) {
                    if (option.isCorrect) btnStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-200";
                    else if (selectedOption.id === option.id) btnStyle = "border-rose-500 bg-rose-500/10 text-rose-200";
                    else btnStyle = "border-slate-800 opacity-40 text-slate-400";
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => !selectedOption && handleOptionSelect(option)}
                      disabled={!!selectedOption}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-all duration-200 flex gap-3 items-start ${btnStyle}`}
                    >
                      <span className="font-mono bg-slate-900/60 px-2 py-0.5 rounded border border-slate-700 text-xs mt-0.5 uppercase">
                        {option.id}
                      </span>
                      <span className="flex-1">{option.text}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOption && (
                <div className={`p-4 rounded-xl border text-sm leading-relaxed space-y-2 animate-fadeIn ${
                  selectedOption.isCorrect ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/30 border-rose-500/30 text-rose-300'
                }`}>
                  <div className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider">
                    {selectedOption.isCorrect ? (
                      <><CheckCircle className="w-4 h-4 text-emerald-400" /> Decisão Inteligente!</>
                    ) : (
                      <><AlertTriangle className="w-4 h-4 text-rose-400" /> Armadilha Oculta!</>
                    )}
                  </div>
                  <p>{selectedOption.feedback}</p>
                  
                  <button
                    onClick={handleNextScenario}
                    className="mt-4 flex items-center gap-1 text-xs font-bold text-white bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg ml-auto transition"
                  >
                    {currentScenario === quizScenarios.length - 1 ? "Ver Meu Diagnóstico" : "Próximo Cenário"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6 text-center py-4">
              <div className="inline-flex p-4 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-400 mb-2">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">Teste Concluído!</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Analisamos suas escolhas metabólicas. Veja abaixo quais áreas necessitam de mais atenção e estudo prático.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto pt-4 text-left">
                {Object.entries(score).map(([category, value]) => (
                  <div key={category} className="bg-slate-800 border border-slate-700 p-4 rounded-2xl space-y-2">
                    <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">{category}</span>
                    <div className="text-lg font-bold text-white">
                      {value === 1 ? "✅ Domínio Bom" : "⚠️ Precisa Estudar"}
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">
                      {category === 'carboidratos' && "Estude o impacto do índice glicêmico versus a carga glicêmica estrutural dos carboidratos no tecido adiposo."}
                      {category === 'proteinas' && "Estude o efeito térmico dos alimentos (TEF) e como os aminoácidos sustentam a basal no DM1."}
                      {category === 'fibras' && "Estude o papel das fibras solúveis na desaceleração do esvaziamento do estômago e no pico pós-prandial."}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setCurrentScenario(0);
                  setScore({ proteinas: 0, fibras: 0, carboidratos: 0 });
                  setQuizFinished(false);
                }}
                className="inline-flex items-center gap-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-slate-900 px-5 py-2.5 rounded-xl transition mt-4"
              >
                <RefreshCw className="w-4 h-4" /> Refazer o Teste
              </button>
            </div>
          )}
        </section>

        {/* SEÇÃO 2: SIMULADOR DINÂMICO */}
        <section className="bg-slate-800/50 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur shadow-xl space-y-6">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-semibold text-white">2. Simulador de Prato e Auditoria Fisiológica</h2>
          </div>
          <p className="text-slate-400 text-sm max-w-2xl">
            Combine alimentos-chave abaixo para montar uma refeição livre e dinâmica. Nosso motor de regras clínico avaliará o impacto instantâneo no seu emagrecimento estável.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Coluna 1: Proteínas */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex justify-between">
                <span>Proteínas Chave</span>
                <span className="text-emerald-400">Saciedade</span>
              </h4>
              <div className="space-y-2">
                {foodLibrary.proteinas.map(food => (
                  <button
                    key={food.id}
                    onClick={() => toggleFoodSelection(food)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex justify-between items-center ${
                      selectedFoods.find(f => f.id === food.id) 
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-300' 
                        : 'bg-slate-800/30 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span>{food.name}</span>
                    <span className="opacity-60">{food.protein}g P</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Coluna 2: Fibras */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex justify-between">
                <span>Fibras Estruturais</span>
                <span className="text-teal-400">Freio Glicêmico</span>
              </h4>
              <div className="space-y-2">
                {foodLibrary.fibras.map(food => (
                  <button
                    key={food.id}
                    onClick={() => toggleFoodSelection(food)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex justify-between items-center ${
                      selectedFoods.find(f => f.id === food.id) 
                        ? 'bg-teal-500/10 border-teal-500 text-teal-300' 
                        : 'bg-slate-800/30 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span>{food.name}</span>
                    <span className="opacity-60">{food.fiber}g F</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Coluna 3: Carboidratos */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2 flex justify-between">
                <span>Carboidratos Inteligentes</span>
                <span className="text-sky-400">Carga Energética</span>
              </h4>
              <div className="space-y-2">
                {foodLibrary.carboidratos.map(food => (
                  <button
                    key={food.id}
                    onClick={() => toggleFoodSelection(food)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex justify-between items-center ${
                      selectedFoods.find(f => f.id === food.id) 
                        ? 'bg-sky-500/10 border-sky-500 text-sky-300' 
                        : 'bg-slate-800/30 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span>{food.name}</span>
                    <span className="opacity-60">{food.carb}g C</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Resumo do Prato Selecionado */}
          <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs text-slate-500 font-semibold block uppercase tracking-wider mb-1">Itens no Prato</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedFoods.length === 0 ? (
                  <span className="text-xs text-slate-500 italic">Nenhum alimento selecionado. Clique nas opções acima para montar.</span>
                ) : (
                  selectedFoods.map(f => (
                    <span key={f.id} className="text-xs bg-slate-800 text-slate-300 border border-slate-700 px-2 py-1 rounded-md">
                      {f.name}
                    </span>
                  ))
                )}
              </div>
            </div>

            <button
              onClick={analyzePlateLocally}
              disabled={selectedFoods.length === 0}
              className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-slate-900 px-6 py-2.5 rounded-xl font-bold text-xs tracking-wide transition uppercase whitespace-nowrap"
            >
              Analisar Meu Prato 🔬
            </button>
          </div>

          {/* Resultado da Auditoria */}
          {auditResult && (
            <div className={`p-5 rounded-2xl border text-sm space-y-4 animate-fadeIn ${
              auditResult.status === 'good' ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' :
              auditResult.status === 'warning' ? 'bg-amber-950/20 border-amber-500/30 text-amber-300' :
              'bg-rose-950/20 border-rose-500/30 text-rose-300'
            }`}>
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-slate-800/60 pb-3">
                <div className="flex items-center gap-2 font-bold">
                  {auditResult.status === 'good' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                  {auditResult.status === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  {auditResult.status === 'danger' && <AlertTriangle className="w-5 h-5 text-rose-400" />}
                  <span>{auditResult.message}</span>
                </div>
                {/* Macronutrientes totais */}
                <div className="flex gap-4 text-xs font-mono text-slate-300 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span>P: <strong className="text-white">{auditResult.totals.protein}g</strong></span>
                  <span>F: <strong className="text-white">{auditResult.totals.fiber}g</strong></span>
                  <span>C: <strong className="text-white">{auditResult.totals.carb}g</strong></span>
                </div>
              </div>

              {auditResult.tips.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Ajustes Dinâmicos Recomendados:</span>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300 leading-relaxed">
                    {auditResult.tips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}