import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { departments, departmentList } from '@/mocks/jobs';
import type { JobDepartment } from '@/mocks/jobs';
import Header from '@/pages/home/components/Header';
import Footer from '@/pages/home/components/Footer';

/* ── Accordion ─────────────────────────── */
function Accordion({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen, children]);

  return (
    <div className="border border-[#d4dae8] rounded-lg overflow-hidden bg-white mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 cursor-pointer"
        style={{
          background: isOpen ? '#00205B' : '#ffffff',
          transition: 'background 0.3s ease',
        }}
      >
        <span
          style={{
            fontFamily: "'Noto Sans JP', sans-serif",
            fontSize: '16px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: isOpen ? '#ffffff' : '#00205B',
            transition: 'color 0.3s ease',
          }}
        >
          {title}
        </span>
        <span
          className="flex items-center justify-center flex-shrink-0"
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: isOpen ? 'rgba(255,255,255,0.2)' : '#f2f3f5',
            transition: 'all 0.3s ease',
          }}
        >
          <i
            className={`ri-arrow-down-s-line transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            style={{ fontSize: '18px', color: isOpen ? '#ffffff' : '#00205B' }}
          />
        </span>
      </button>
      <div
        ref={contentRef}
        style={{
          height,
          overflow: 'hidden',
          transition: 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  );
}

/* ── Radar Chart ───────────────────────── */
function RadarChart({ data, size = 220 }: { data: { label: string; value: number }[]; size?: number }) {
  const center = size / 2;
  const radius = size * 0.38;
  const angleStep = (2 * Math.PI) / data.length;
  const levels = 4;

  const getPoint = (i: number, val: number) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (val / 100) * radius;
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
  };

  const pathPoints = data.map((d, i) => getPoint(i, d.value));
  const pathD = pathPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {Array.from({ length: levels }, (_, i) => {
          const r = ((i + 1) / levels) * radius;
          const points = data.map((_, j) => {
            const angle = j * angleStep - Math.PI / 2;
            return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
          });
          return <polygon key={i} points={points.join(' ')} fill="none" stroke="#d4dae8" strokeWidth="1" />;
        })}
        {data.map((_, i) => {
          const end = getPoint(i, 100);
          return <line key={`axis-${i}`} x1={center} y1={center} x2={end.x} y2={end.y} stroke="#d4dae8" strokeWidth="1" />;
        })}
        <path d={pathD} fill="rgba(0,32,91,0.15)" stroke="#00205B" strokeWidth="2" />
        {pathPoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill="#00205B" />)}
        {data.map((d, i) => {
          const angle = i * angleStep - Math.PI / 2;
          const labelR = radius + 22;
          const x = center + labelR * Math.cos(angle);
          const y = center + labelR * Math.sin(angle);
          const anchor = Math.abs(Math.cos(angle)) < 0.3 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';
          return (
            <text key={`label-${i}`} x={x} y={y} textAnchor={anchor} dominantBaseline="middle"
              style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '12px', fontWeight: 500, fill: '#555555' }}>
              {d.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

/* ─── Job Type Cards ─── */
function JobTypeCards({ data }: { data: JobDepartment['jobTypes'] }) {
  return (
    <div>
      <p className="mb-5" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '18px', fontWeight: 700, color: '#00205B', lineHeight: 1.5 }}>
        {data.title}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.cards.map((card) => (
          <div key={card.name} className="bg-[#f8f9fb] rounded-lg overflow-hidden">
            <div className="overflow-hidden" style={{ aspectRatio: '16/10' }}>
              <img src={card.image} alt={card.name} className="w-full h-full object-cover object-top" />
            </div>
            <div className="p-4">
              <p className="mb-2" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '15px', fontWeight: 700, color: '#00205B' }}>
                {card.name}
              </p>
              <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', color: '#555555', lineHeight: 1.7 }}>
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Process Steps ─── */
function ProcessSteps({ data }: { data: JobDepartment['process'] }) {
  return (
    <div>
      <p className="mb-5" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '18px', fontWeight: 700, color: '#00205B', lineHeight: 1.5 }}>
        {data.title}
      </p>
      <div className="space-y-0">
        {data.steps.map((step, i, arr) => (
          <div key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0" style={{ background: '#00205B' }}>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>{i + 1}</span>
              </div>
              {i < arr.length - 1 && <div className="w-[2px] flex-1" style={{ background: '#d4dae8', minHeight: '24px' }} />}
            </div>
            <div className="pb-6">
              <p className="mb-1" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '15px', fontWeight: 700, color: '#00205B' }}>{step.label}</p>
              <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', color: '#555555', lineHeight: 1.7 }}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Schedule ─── */
function ScheduleSection({ data }: { data: JobDepartment['schedule'] }) {
  return (
    <div>
      <p className="mb-5" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '18px', fontWeight: 700, color: '#00205B', lineHeight: 1.5 }}>
        {data.title}
      </p>
      <div className="space-y-3">
        {data.items.map((item) => (
          <div key={item.time} className="flex items-center gap-4 p-4 rounded-lg" style={{ background: '#f8f9fb' }}>
            <div className="flex items-center gap-2 flex-shrink-0" style={{ minWidth: '80px' }}>
              <i className={item.icon} style={{ fontSize: '16px', color: '#00205B' }} />
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '15px', fontWeight: 700, color: '#00205B' }}>{item.time}</span>
            </div>
            <div style={{ width: '1px', height: '24px', background: '#d4dae8' }} />
            <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '14px', color: '#555555', lineHeight: 1.6 }}>{item.activity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Charm Section ─── */
function CharmSection({ data }: { data: JobDepartment['charm'] }) {
  return (
    <div>
      <p className="mb-5" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '18px', fontWeight: 700, color: '#00205B', lineHeight: 1.5 }}>
        {data.title}
      </p>
      <div className="flex flex-col sm:flex-row gap-5 mb-6 p-5 rounded-lg" style={{ background: '#f8f9fb' }}>
        <div className="flex-shrink-0 rounded-lg overflow-hidden" style={{ width: 'clamp(140px, 20vw, 200px)', height: 'clamp(140px, 20vw, 200px)' }}>
          <img src={data.voice.image} alt="Voice" className="w-full h-full object-cover object-top" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="mb-2" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', fontWeight: 700, color: '#00205B', letterSpacing: '0.1em' }}>
            VOICE {data.voice.number}
          </p>
          <p className="mb-3" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '16px', fontWeight: 700, color: '#333333', lineHeight: 1.5 }}>
            {data.voice.title}
          </p>
          <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '14px', color: '#555555', lineHeight: 1.8 }}>
            {data.voice.text}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.points.map((point, i) => (
          <div key={i} className="flex items-start gap-3 p-4 rounded-lg" style={{ background: '#f8f9fb' }}>
            <div className="w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0 mt-0.5" style={{ background: '#00205B' }}>
              <i className="ri-check-line" style={{ fontSize: '12px', color: '#ffffff' }} />
            </div>
            <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '14px', color: '#555555', lineHeight: 1.6 }}>{point}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Diagnosis Section ─── */
function DiagnosisSection({ data }: { data: JobDepartment['diagnosis'] }) {
  return (
    <div>
      <p className="mb-5" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '18px', fontWeight: 700, color: '#00205B', lineHeight: 1.5 }}>
        {data.title}
      </p>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <RadarChart data={data.chartPoints} />
        <div className="flex-1 min-w-0">
          <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '14px', color: '#555555', lineHeight: 1.9 }}>
            {data.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {data.chartPoints.map((p) => (
              <span key={p.label} className="px-3 py-1.5 rounded-full"
                style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '12px', fontWeight: 500, color: '#00205B', background: '#e8ecf3' }}>
                {p.label}: {p.value}%
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════
   Job Detail Page
   ═════════════════════════════════════════ */
export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [dept, setDept] = useState<JobDepartment | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string>('仕事内容（職種）');

  useEffect(() => {
    const found = departments.find((d) => d.id === id);
    if (found) {
      setDept(found);
      window.scrollTo(0, 0);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  if (!dept) return null;

  const toggleAccordion = (title: string) => {
    setOpenAccordion(openAccordion === title ? '' : title);
  };

  return (
    <div className="min-h-screen bg-[#f2f3f5]" style={{ overflowX: 'hidden' }}>
      <Header />

      <main className="pt-[72px]">
        {/* ═══ Page Header ═══ */}
        <section
          className="relative overflow-hidden"
          style={{ background: '#00205B', paddingTop: '60px', paddingBottom: '60px' }}
        >
          <div className="max-w-[1160px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <p className="mb-2" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '13px', fontWeight: 500, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
                NAGINO Careers
              </p>
              <h1 style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: 'clamp(28px, 2.5vw + 16px, 44px)', fontWeight: 700, letterSpacing: '0.05em', color: '#ffffff', lineHeight: 1.2 }}>
                職種紹介
              </h1>
            </div>
          </div>
          <div className="absolute top-0 right-0 pointer-events-none" style={{ width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)', transform: 'translate(30%, -30%)' }} />
        </section>

        {/* ═══ Main Content ═══ */}
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '48px' }} className="max-lg:block">

            {/* ── Left: Department Navigation ── */}
            <aside>
              <div className="sticky top-[88px]">
                <p className="mb-4" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '14px', fontWeight: 700, color: '#00205B', letterSpacing: '0.08em' }}>
                  部署一覧
                </p>
                <nav className="flex flex-col gap-1">
                  {departmentList.map((d) => {
                    const isActive = d.id === id;
                    return (
                      <button
                        key={d.id}
                        onClick={() => navigate(`/jobs/${d.id}`)}
                        className="text-left px-4 py-3 rounded-md cursor-pointer whitespace-nowrap transition-all duration-200"
                        style={{
                          fontFamily: "'Noto Sans JP', sans-serif",
                          fontSize: '14px',
                          fontWeight: isActive ? 700 : 400,
                          color: isActive ? '#ffffff' : '#555555',
                          background: isActive ? '#00205B' : 'transparent',
                          letterSpacing: '0.02em',
                          border: isActive ? 'none' : '1px solid #e8ecf3',
                        }}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </nav>
                <button
                  onClick={() => navigate('/')}
                  className="mt-6 flex items-center gap-2 cursor-pointer group"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', fontWeight: 500, color: '#888888', letterSpacing: '0.04em', background: 'none', border: 'none' }}
                >
                  <i className="ri-arrow-left-line transition-transform group-hover:-translate-x-1" />
                  <span>TOPへ戻る</span>
                </button>
              </div>
            </aside>

            {/* ── Right: Department Content ── */}
            <div>
              {/* Department Hero */}
              <div className="mb-10">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0 rounded-full overflow-hidden" style={{ width: 'clamp(120px, 18vw, 180px)', height: 'clamp(120px, 18vw, 180px)' }}>
                    <img src={dept.heroImage} alt={dept.label} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="flex-1 min-w-0 pt-2">
                    <h2 className="mb-3" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: 'clamp(22px, 1.8vw + 10px, 32px)', fontWeight: 700, color: '#00205B', letterSpacing: '0.04em', lineHeight: 1.3 }}>
                      {dept.title}
                    </h2>
                    <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: 'clamp(15px, 0.8vw + 11px, 19px)', fontWeight: 400, color: '#555555', lineHeight: 1.8, letterSpacing: '0.02em' }}>
                      {dept.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Flow Steps */}
              <div className="mb-10">
                <p className="mb-4" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', fontWeight: 700, color: '#00205B', letterSpacing: '0.08em' }}>
                  関連部署フロー
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {dept.flowSteps.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="px-4 py-2 rounded-full" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', fontWeight: 600, color: step === dept.label ? '#ffffff' : '#00205B', background: step === dept.label ? '#00205B' : '#e8ecf3', letterSpacing: '0.02em' }}>
                        {step}
                      </span>
                      {i < dept.flowSteps.length - 1 && (
                        <i className="ri-arrow-down-line text-[#00205B]" style={{ fontSize: '14px' }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Accordion: 仕事内容（職種） */}
              <Accordion title="仕事内容（職種）" isOpen={openAccordion === '仕事内容（職種）'} onToggle={() => toggleAccordion('仕事内容（職種）')}>
                <JobTypeCards data={dept.jobTypes} />
              </Accordion>

              {/* Accordion: 仕事内容（業務・流れ） */}
              <Accordion title="仕事内容（業務・流れ）" isOpen={openAccordion === '仕事内容（業務・流れ）'} onToggle={() => toggleAccordion('仕事内容（業務・流れ）')}>
                <ProcessSteps data={dept.process} />
              </Accordion>

              {/* Accordion: 1日のスケジュール */}
              <Accordion title="1日のスケジュール" isOpen={openAccordion === '1日のスケジュール'} onToggle={() => toggleAccordion('1日のスケジュール')}>
                <ScheduleSection data={dept.schedule} />
              </Accordion>

              {/* Accordion: 魅力 */}
              <Accordion title="魅力" isOpen={openAccordion === '魅力'} onToggle={() => toggleAccordion('魅力')}>
                <CharmSection data={dept.charm} />
              </Accordion>

              {/* Accordion: 部署診断 */}
              <Accordion title="部署診断" isOpen={openAccordion === '部署診断'} onToggle={() => toggleAccordion('部署診断')}>
                <DiagnosisSection data={dept.diagnosis} />
              </Accordion>

              {/* Senior Members */}
              <div className="mt-10">
                <p className="mb-6" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '20px', fontWeight: 700, color: '#00205B', letterSpacing: '0.04em' }}>
                  {dept.seniors.title}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {dept.seniors.members.map((member) => (
                    <div key={member.initials} className="flex gap-4 p-5 rounded-lg bg-white border border-[#e8ecf3]">
                      <div className="flex-shrink-0 rounded-full overflow-hidden" style={{ width: '80px', height: '80px' }}>
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', fontWeight: 700, color: '#00205B', letterSpacing: '0.05em' }}>
                            {member.initials}
                          </span>
                          <span style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '12px', color: '#888888' }}>
                            {member.year}
                          </span>
                        </div>
                        <p className="mb-2" style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '15px', fontWeight: 700, color: '#333333' }}>
                          {member.name}
                        </p>
                        <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '13px', color: '#555555', lineHeight: 1.7 }}>
                          {member.comment}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}