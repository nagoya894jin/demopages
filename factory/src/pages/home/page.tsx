import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MessageSection from './components/MessageSection';
import AboutSection from './components/AboutSection';
import ValuesSection from './components/ValuesSection';
import VoiceSection from './components/VoiceSection';
import InterviewSection from './components/InterviewSection';
import RoundtableSection from './components/RoundtableSection';
import WorkstyleBanner from './components/WorkstyleBanner';
import RecruitSection from './components/RecruitSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f2f3f5]" style={{ overflowX: 'hidden' }}>
      <Header />
      <main>
        {/* ── Hero ─────────────────────── */}
        <HeroSection />

        {/* ── Message ──────────────────── */}
        <MessageSection />

        {/* ── About ────────────────────── */}
        <AboutSection />

        {/* ── Values ───────────────────── */}
        <ValuesSection />

        {/*
          ── Voice ────────────────────────
          VoiceSection includes:
            WaveDivider wave1-top  (#f2f3f5 → #00205B)
            [navy content block]
            WaveDivider wave1-bottom (#00205B → #f2f3f5)
        */}
        <VoiceSection />

        {/*
          ── Interview ─────────────────────
          InterviewSection includes:
            [#f2f3f5 content]
            WaveDivider wave2-bottom (#f2f3f5 → #e4e8f0)
        */}
        <InterviewSection />

        {/*
          ── Roundtable ────────────────────
          Sits on #e4e8f0 (slightly darker gray) to
          visually separate from Interview via the wave
        */}
        <RoundtableSection />

        {/*
          ── Workstyle Banner ──────────────
          WorkstyleBanner includes:
            WaveDivider wave3-top  (#f2f3f5 → #00205B overlay)
            [navy banner content]
            WaveDivider wave1-bottom (#00205B → #f2f3f5)
        */}
        <WorkstyleBanner />

        {/*
          ── Recruit ───────────────────────
          RecruitSection includes subtle wave transition
        */}
        <RecruitSection />
      </main>

      {/*
        ── Footer ────────────────────────
        Footer includes:
          WaveDivider wave-footer (#f2f3f5 → #e8ecf3)
          [footer content on #e8ecf3]
      */}
      <Footer />
    </div>
  );
}