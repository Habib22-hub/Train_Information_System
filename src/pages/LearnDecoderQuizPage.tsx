import React, { useState } from 'react';
import { 
  GraduationCap, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Sparkles, 
  Compass, 
  Layers, 
  ArrowRight,
  BookOpen,
  Info
} from 'lucide-react';

interface LearnDecoderQuizPageProps {
  navigate: (path: string) => void;
}

export const LearnDecoderQuizPage: React.FC<LearnDecoderQuizPageProps> = ({ navigate }) => {
  // Locomotive Decoder State
  const [gauge, setGauge] = useState<'W' | 'Y' | 'Z' | 'N'>('W');
  const [power, setPower] = useState<'A' | 'D' | 'C' | 'CA' | 'B'>('A');
  const [service, setService] = useState<'P' | 'G' | 'M' | 'S'>('P');
  const [genNumber, setGenNumber] = useState<string>('7');

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answersState, setAnswersState] = useState<{ [key: number]: number }>({});

  const gaugeDescriptions: Record<string, string> = {
    W: 'Broad Gauge (5 ft 6 in / 1,676 mm) - The standard mainline gauge in India & South Asia.',
    Y: 'Metre Gauge (1,000 mm) - Historic regional lines.',
    Z: 'Narrow Gauge (2 ft 6 in / 762 mm) - Mountain and heritage railways.',
    N: 'Standard Gauge (1,435 mm / 4 ft 8.5 in) - Global mainline and urban metro standard.',
  };

  const powerDescriptions: Record<string, string> = {
    A: 'AC Electric Traction (25,000 V / 50 Hz Single Phase Overhead Catenary)',
    D: 'Diesel Propulsion (Internal Combustion Turbocharged Engine with Electric Alternator)',
    C: 'DC Electric Traction (1,500 V DC legacy overhead catenary or 750 V 3rd rail)',
    CA: 'Dual Voltage AC/DC (Compatible with both 25 kV AC and 1,500 V DC tracks)',
    B: 'Battery Electric (Chemical energy storage for zero-emission shunting and yards)',
  };

  const serviceDescriptions: Record<string, string> = {
    P: 'Passenger Express Duty (Higher top speed gearing, Head-On-Generation for coach climate)',
    G: 'Goods / Heavy Freight Duty (High starting tractive effort, lower gearing for heavy mineral trains)',
    M: 'Mixed Service (Dual purpose gearing suitable for passenger express and freight turns)',
    S: 'Shunting / Yard Pilot Duty (Low speed, heavy-duty yard maneuvering)',
  };

  const generatedCode = `${gauge}${power}${service}-${genNumber}`;

  // Sample Matching Locomotive
  const getMatchingSample = () => {
    if (generatedCode === 'WAP-7') return { name: 'WAP-7 (6,350 HP Passenger Electric)', link: '/engines/loco-wap7' };
    if (generatedCode === 'WAG-9') return { name: 'WAG-9 (6,120 HP Heavy Freight Electric)', link: '/engines/loco-wag9' };
    if (generatedCode === 'WAG-12') return { name: 'WAG-12B (12,000 HP Twin-Section Heavy Freight)', link: '/engines/loco-wag12' };
    if (generatedCode === 'WDG-4') return { name: 'WDG-4 / WDG-4G (GEVO Freight Diesel)', link: '/engines/loco-wdg4g' };
    if (generatedCode === 'WDM-3') return { name: 'WDM-3D (ALCO 3,300 HP Mixed Locomotive)', link: '/engines/loco-wdm3d' };
    return null;
  };

  const match = getMatchingSample();

  // Quiz Questions
  const quizQuestions = [
    {
      question: 'In the Indian Railways locomotive classification "WAP-7", what does the letter "P" signify?',
      options: ['Powerful Engine', 'Passenger Service Duty', 'Pantograph Driven', 'Primary Traction'],
      correct: 1,
      explanation: 'In the standard IRS code: W = Broad Gauge, A = AC Electric, P = Passenger Service, and 7 = 7th generation model.',
    },
    {
      question: 'What is the primary safety advantage of LHB coaches over legacy ICF coaches in high-speed derailments?',
      options: [
        'They are made of wood which absorbs vibration',
        'Anti-telescopic stainless steel shells with CBC couplers that prevent coach overriding/climbing',
        'They do not use wheels or axles',
        'They use magnetic levitation solely',
      ],
      correct: 1,
      explanation: 'LHB coaches feature stainless steel crumple zones and Centre Buffer Couplers (CBC) that prevent coaches from climbing atop one another.',
    },
    {
      question: 'What is the wheel arrangement of a locomotive designated as "Co-Co"?',
      options: [
        'Two 2-axle bogies with 4 driven wheels',
        'Two 3-axle bogies where every individual axle is driven by its own traction motor (6 powered axles)',
        'Three 2-axle bogies',
        'A single articulated steam driving axle',
      ],
      correct: 1,
      explanation: 'Co-Co indicates two bogies of 3 axles each, where all 6 axles have independent traction motors (e.g. WAP-7, WAG-9).',
    },
    {
      question: 'Which of the following freight wagons is specifically engineered for transporting petroleum and liquid fuels?',
      options: ['BOXNHL (Open High-Sided Box)', 'BTPN (Bogie Tank Petroleum Naphtha)', 'BCNHL (Covered Box)', 'BLCA (Flat Container Spine)'],
      correct: 1,
      explanation: 'BTPN stands for Bogie Tank Petroleum Naphtha, used universally for transporting kerosene, petrol, diesel, and liquid hydrocarbons.',
    },
    {
      question: 'What does "Head-On-Generation" (HOG) technology on modern electric locomotives achieve?',
      options: [
        'Powers the locomotive headlights using solar cells',
        'Draws hotel electrical power directly from the overhead 25 kV wire to run AC & lighting in passenger coaches, eliminating diesel generator cars',
        'Increases steam boiler pressure',
        'Cools the locomotive brakes with liquid nitrogen',
      ],
      correct: 1,
      explanation: 'HOG uses auxiliary converters on locomotives like WAP-7 to supply clean hotel power directly to coaches, cutting noise and diesel fuel costs.',
    },
    {
      question: 'Which iconic steam locomotive holds the distinction of being the world’s largest operating 4-8-8-4 articulated steam engine?',
      options: ['Flying Scotsman', 'Union Pacific Big Boy 4014', 'Fairy Queen', 'Mallard 4468'],
      correct: 1,
      explanation: 'Union Pacific Big Boy 4014 has a 4-8-8-4 wheel arrangement, generating over 6,290 HP to haul heavy freight over Wasatch grades.',
    },
  ];

  const handleSelectQuizAnswer = (index: number) => {
    if (selectedAnswer !== null) return; // already answered
    setSelectedAnswer(index);
    setAnswersState({ ...answersState, [currentQuestionIndex]: index });
    if (index === quizQuestions[currentQuestionIndex].correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuiz = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizCompleted(false);
    setAnswersState({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-red-950 border border-slate-800 p-8 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
            <GraduationCap className="w-4 h-4" />
            <span>Interactive Academy & Trivia</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Locomotive Decoder & Railway Knowledge Center
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Experiment with class code syntax, understand wheel notations (UIC & Whyte), and test your railway engineering knowledge with our interactive quiz.
          </p>
        </div>
      </div>

      {/* SECTION 1: INTERACTIVE LOCOMOTIVE CLASS DECODER */}
      <section className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-8">
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Syntax Tool</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">
            Build & Decode Any Locomotive Code
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Select the gauge, traction mode, duty cycle, and series index below to decipher its engineering specification.
          </p>
        </div>

        {/* Decoder Selector Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* 1. Track Gauge */}
          <div className="space-y-2">
            <label className="block text-slate-300 font-bold uppercase tracking-wider text-[11px]">
              1. Track Gauge ({gauge})
            </label>
            <div className="space-y-1.5">
              {[
                { code: 'W', label: 'Broad Gauge (1,676 mm)' },
                { code: 'Y', label: 'Metre Gauge (1,000 mm)' },
                { code: 'Z', label: 'Narrow Gauge (762 mm)' },
                { code: 'N', label: 'Standard Gauge (1,435 mm)' },
              ].map((g) => (
                <button
                  key={g.code}
                  onClick={() => setGauge(g.code as any)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                    gauge === g.code
                      ? 'bg-amber-400 text-slate-950 font-bold border-amber-400 shadow-md'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-sm">{g.code}</span> - {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Traction Power */}
          <div className="space-y-2">
            <label className="block text-slate-300 font-bold uppercase tracking-wider text-[11px]">
              2. Traction Power ({power})
            </label>
            <div className="space-y-1.5">
              {[
                { code: 'A', label: 'AC Electric (25 kV)' },
                { code: 'D', label: 'Diesel Turbo Electric' },
                { code: 'C', label: 'DC Electric (1.5 kV)' },
                { code: 'CA', label: 'Dual AC / DC' },
                { code: 'B', label: 'Battery Electric' },
              ].map((p) => (
                <button
                  key={p.code}
                  onClick={() => setPower(p.code as any)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                    power === p.code
                      ? 'bg-blue-500 text-white font-bold border-blue-400 shadow-md'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-sm">{p.code}</span> - {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Service Type */}
          <div className="space-y-2">
            <label className="block text-slate-300 font-bold uppercase tracking-wider text-[11px]">
              3. Service Duty ({service})
            </label>
            <div className="space-y-1.5">
              {[
                { code: 'P', label: 'Passenger Express' },
                { code: 'G', label: 'Goods / Heavy Freight' },
                { code: 'M', label: 'Mixed Passenger/Freight' },
                { code: 'S', label: 'Shunting Yard Pilot' },
              ].map((s) => (
                <button
                  key={s.code}
                  onClick={() => setService(s.code as any)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                    service === s.code
                      ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-sm">{s.code}</span> - {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Generation / Power Index */}
          <div className="space-y-2">
            <label className="block text-slate-300 font-bold uppercase tracking-wider text-[11px]">
              4. Generation Series ({genNumber})
            </label>
            <div className="space-y-1.5">
              {['7', '9', '12', '4', '3', '5'].map((num) => (
                <button
                  key={num}
                  onClick={() => setGenNumber(num)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                    genNumber === num
                      ? 'bg-purple-500 text-white font-bold border-purple-400 shadow-md'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-sm">Gen {num}</span> (Series index #{num})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Result Display Box */}
        <div className="p-6 rounded-2xl bg-slate-950 border-2 border-amber-500/40 shadow-inner flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Decoded Class Code</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-wider">
              {generatedCode}
            </div>
            <div className="space-y-1 text-xs text-slate-300 max-w-xl">
              <p><strong className="text-amber-400">{gauge}:</strong> {gaugeDescriptions[gauge]}</p>
              <p><strong className="text-blue-400">{power}:</strong> {powerDescriptions[power]}</p>
              <p><strong className="text-emerald-400">{service}:</strong> {serviceDescriptions[service]}</p>
              <p><strong className="text-purple-400">{genNumber}:</strong> Model generation & power rating index #{genNumber}.</p>
            </div>
          </div>

          {match ? (
            <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/40 text-center md:text-left space-y-2 shrink-0 max-w-xs">
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                Catalog Match Found
              </span>
              <p className="text-xs font-bold text-white">{match.name}</p>
              <button
                onClick={() => navigate(match.link)}
                className="w-full py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 shadow-md"
              >
                <span>View In Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-500 text-center md:text-right">
              Theoretical / Custom Railway Code Configuration
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: WHYTE VS UIC WHEEL ARRANGEMENT VISUALIZER */}
      <section className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Wheel Arrangement Notation</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">
            Understanding UIC vs Whyte Wheel Notations
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Whyte notation counts individual wheels (steam), while UIC notation counts powered and idle axles (modern electric & diesel).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-mono text-lg font-bold text-amber-400 block">Co-Co (UIC)</span>
            <span className="text-xs font-semibold text-slate-200">Two 3-Axle Powered Bogies</span>
            <p className="text-slate-400 leading-relaxed">
              Standard heavy hauler design (e.g. WAP-7, WAG-9, GEVO). 6 axles, each powered with its own motor for massive tractive adhesion.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-mono text-lg font-bold text-blue-400 block">Bo-Bo (UIC)</span>
            <span className="text-xs font-semibold text-slate-200">Two 2-Axle Powered Bogies</span>
            <p className="text-slate-400 leading-relaxed">
              Agile high-speed and passenger configuration (e.g. Siemens Vectron, WAP-5). Shorter wheelbase provides low track wear on sharp curves.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-mono text-lg font-bold text-emerald-400 block">Bo-Bo-Bo (UIC)</span>
            <span className="text-xs font-semibold text-slate-200">Three 2-Axle Articulated Bogies</span>
            <p className="text-slate-400 leading-relaxed">
              Allows 6 powered axles while preserving short bogie articulation for tight mountain curves and steep switchbacks.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-mono text-lg font-bold text-purple-400 block">4-8-8-4 (Whyte)</span>
            <span className="text-xs font-semibold text-slate-200">Big Boy Steam Mallet</span>
            <p className="text-slate-400 leading-relaxed">
              4 leading pilot wheels, two sets of 8 coupled driving wheels, and 4 trailing truck wheels under the firebox.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: 6-QUESTION RAILWAY TRIVIA QUIZ */}
      <section className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>Interactive Trivia Challenge</span>
            </div>
            <h2 className="text-2xl font-bold text-white mt-1">
              Railway Encyclopedia Master Quiz
            </h2>
          </div>
          {!quizCompleted && (
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-950 text-amber-300 border border-slate-800">
              Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </span>
          )}
        </div>

        {!quizCompleted ? (
          <div className="space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
              {quizQuestions[currentQuestionIndex].question}
            </h3>

            {/* Answer Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {quizQuestions[currentQuestionIndex].options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrect = idx === quizQuestions[currentQuestionIndex].correct;
                const isSubmitted = selectedAnswer !== null;

                let btnStyle = 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-200';
                if (isSubmitted) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleSelectQuizAnswer(idx)}
                    className={`p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                    {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation box on answer */}
            {selectedAnswer !== null && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 animate-fadeIn">
                <div className="flex items-center gap-2">
                  {selectedAnswer === quizQuestions[currentQuestionIndex].correct ? (
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Correct Answer!
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                      <XCircle className="w-4 h-4" /> Incorrect!
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {quizQuestions[currentQuestionIndex].explanation}
                </p>
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleNextQuiz}
                    className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
                  >
                    <span>{currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question' : 'View Final Score'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Quiz Results Score Card */
          <div className="py-8 text-center space-y-6 max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-500/20 border-2 border-amber-500/50 flex items-center justify-center text-amber-400">
              <Sparkles className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Quiz Complete!</span>
              <h3 className="text-3xl font-black text-white">
                You Scored {score} / {quizQuestions.length}
              </h3>
              <p className="text-xs text-slate-400">
                {score === quizQuestions.length
                  ? 'Master Railway Engineer! You scored a perfect 100% on rolling stock systems.'
                  : score >= 4
                  ? 'Great score! You possess strong knowledge of global locomotive and coach technologies.'
                  : 'Keep exploring our encyclopedia catalog to sharpen your railway knowledge!'}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleResetQuiz}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 border border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>
              <button
                onClick={() => navigate('/engines')}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-2 shadow-md"
              >
                <span>Study Locomotives</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
