/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import UnicornScene from "unicornstudio-react";
import { Brain, Cloud, Layers, CheckCircle2, X, ArrowRight, Activity, Zap, Shield, Code2, Cpu, Globe, Menu } from "lucide-react";

export default function App() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-body selection:bg-neon-cyan selection:text-black">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 glass-nav">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black tracking-tighter text-white uppercase font-headline">
            SAFFIR
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 ml-auto">
            <a className="text-electric-blue font-bold border-b-2 border-neon-cyan pb-1 antialiased tracking-tight" href="#home">Home</a>
            <a className="text-gray-400 hover:text-white transition-all duration-300 hover:text-neon-cyan antialiased tracking-tight" href="#services">Services</a>
            <a className="text-gray-400 hover:text-white transition-all duration-300 hover:text-neon-cyan antialiased tracking-tight" href="#solutions">Solutions</a>
            <a className="text-gray-400 hover:text-white transition-all duration-300 hover:text-neon-cyan antialiased tracking-tight" href="#about">About</a>
            <a className="text-gray-400 hover:text-white transition-all duration-300 hover:text-neon-cyan antialiased tracking-tight" href="#contact">Contact</a>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden ml-auto text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-8 pb-6 flex flex-col gap-4 glass-nav">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Services', href: '#services' },
              { label: 'Solutions', href: '#solutions' },
              { label: 'About', href: '#about' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-neon-cyan transition-colors py-2 text-lg font-medium tracking-tight border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative w-full h-screen overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <UnicornScene
            projectId="w0YHz1LXkzRdoe86NENn"
            width="100%"
            height="100%"
            scale={1}
            dpi={1.5}
          />
        </div>
        {/* 텍스트 영역 검정 배경으로 덮기 */}
        <div className="absolute bottom-0 left-0 right-0 z-10 h-[65%] bg-gradient-to-t from-black from-60% via-black/95 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col items-center justify-end h-full pb-24 text-center pointer-events-none">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[1.1] mb-6"
          >
            Engineering the Future<br />with <span className="text-electric-blue text-glow-blue">AI & SaaS.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-2xl text-gray-300 font-light tracking-wide max-w-2xl"
          >
            We turn complex challenges into seamless digital experiences.
          </motion.p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-8 bg-black relative" id="services">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div>
              <h2 className="text-sm uppercase tracking-[0.3em] text-electric-blue mb-4 font-bold">
                Core Expertise
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                압도적인 기술 격차
              </h3>
              <div className="h-1 w-24 bg-neon-cyan shadow-[0_0_15px_rgba(0,255,255,0.5)]"></div>
            </div>
            <p className="text-on-surface-variant max-w-lg text-lg leading-relaxed break-keep">
              수평적 확장성과 고성능 데이터 처리를 위해 설계된 맞춤형 기술 파운데이션을 경험하십시오.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-surface-container-low p-10 border-beam transition-all duration-500 hover:-translate-y-2 group rounded-sm flex flex-col h-full"
            >
              <div className="mb-10 inline-block p-4 bg-black/50 rounded-lg border border-white/5 group-hover:border-neon-cyan/30 transition-colors self-start">
                <Brain className="w-10 h-10 text-neon-cyan group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,255,255,0.8)] transition-all duration-300" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-white tracking-tight">
                맞춤형 AI 솔루션 도입
              </h4>
              <p className="text-on-surface-variant leading-relaxed break-keep flex-grow">
                워크플로우에 지능을 더합니다. 대규모 언어 모델(LLM) 파인튜닝부터 비즈니스 도메인에 특화된 예측 분석 엔진까지, 실질적인 가치를 창출하는 AI를 구축합니다.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface-container-low p-10 border-beam transition-all duration-500 hover:-translate-y-2 group rounded-sm flex flex-col h-full"
            >
              <div className="mb-10 inline-block p-4 bg-black/50 rounded-lg border border-white/5 group-hover:border-electric-blue/30 transition-colors self-start">
                <Cloud className="w-10 h-10 text-electric-blue group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,123,255,0.8)] transition-all duration-300" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-white tracking-tight">
                SaaS 프로덕트 개발
              </h4>
              <p className="text-on-surface-variant leading-relaxed break-keep flex-grow">
                수백만 명의 사용자까지 마찰 없이 확장 가능한 멀티테넌트 플랫폼을 아키텍처 단계부터 견고하게 설계합니다. 글로벌 스케일의 트래픽을 감당하는 인프라를 제공합니다.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-surface-container-low p-10 border-beam transition-all duration-500 hover:-translate-y-2 group rounded-sm flex flex-col h-full"
            >
              <div className="mb-10 inline-block p-4 bg-black/50 rounded-lg border border-white/5 group-hover:border-white/30 transition-colors self-start">
                <Layers className="w-10 h-10 text-white group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] transition-all duration-300" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-white tracking-tight">
                디지털 트랜스포메이션
              </h4>
              <p className="text-on-surface-variant leading-relaxed break-keep flex-grow">
                노후화된 레거시 시스템을 클라우드 네이티브 아키텍처와 마이크로서비스(MSA) 기반으로 현대화합니다. 비즈니스의 민첩성과 운영 효율성을 극대화합니다.
              </p>
            </motion.div>
          </div>

          {/* Tech Stack Marquee */}
          <div className="mt-40 relative">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.3em] text-gray-500 font-bold">Supported Technologies</span>
            </div>
            <div className="overflow-hidden relative flex w-full">
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
              <div className="flex animate-marquee whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity duration-500">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex gap-16 px-8 items-center">
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">REACT</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">NEXT.JS</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">PYTHON</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">TENSORFLOW</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">KUBERNETES</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">AWS</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">GO</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">RUST</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">WEBASSEMBLY</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-32 bg-surface-container-lowest relative" id="solutions">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-neon-cyan mb-4 block font-bold">
              The Efficiency Paradox
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white">
              왜 SAFFIR를 선택하는가
            </h2>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto break-keep">
              업계 리더들이 기존의 비효율적인 방법론을 버리고 SAFFIR 시스템을 도입하는 명확한 이유.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="overflow-x-auto"
          >
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="text-left border-b border-outline-variant/30">
                  <th className="py-8 px-6 text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-500 w-1/3">
                    Feature Set
                  </th>
                  <th className="py-8 px-6 text-lg md:text-xl font-black text-neon-cyan text-center w-1/3 text-glow-cyan">
                    SAFFIR SYSTEMS
                  </th>
                  <th className="py-8 px-6 text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-500 text-center w-1/3">
                    Standard Methods
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { en: "Business Efficiency", ko: "비즈니스 효율성 극대화" },
                  { en: "Scalability Matrix", ko: "무한한 확장성 (Scalability)" },
                  { en: "User-Centric UI/UX", ko: "사용자 중심의 UI/UX" },
                  { en: "Real-time Data Sync", ko: "실시간 데이터 동기화" },
                ].map((feature, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-surface-container-low/50 transition-colors duration-300 group"
                  >
                    <td className="py-8 px-6">
                      <div className="text-lg font-bold text-white mb-1">{feature.ko}</div>
                      <div className="text-xs tracking-widest text-gray-500 uppercase">{feature.en}</div>
                    </td>
                    <td className="py-8 px-6 text-center bg-neon-cyan/5 group-hover:bg-neon-cyan/10 transition-colors">
                      <CheckCircle2 className="inline-block w-8 h-8 text-neon-cyan drop-shadow-[0_0_12px_rgba(0,255,255,0.8)]" />
                    </td>
                    <td className="py-8 px-6 text-center text-gray-700 group-hover:text-gray-500 transition-colors">
                      <X className="inline-block w-6 h-6" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Proven Metrics */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32"
          >
            <div className="p-10 border border-outline-variant/30 bg-black/50 backdrop-blur-sm rounded-sm text-center group hover:border-neon-cyan/50 transition-colors">
              <Activity className="w-12 h-12 text-neon-cyan mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-5xl font-black text-white mb-2">99.99<span className="text-3xl">%</span></h4>
              <p className="text-sm tracking-widest text-gray-500 uppercase font-bold mb-6">Uptime SLA</p>
              <p className="text-on-surface-variant text-sm break-keep leading-relaxed">무중단 아키텍처 설계를 통해 트래픽 폭주 시에도 엔터프라이즈급 안정성을 보장합니다.</p>
            </div>
            <div className="p-10 border border-outline-variant/30 bg-black/50 backdrop-blur-sm rounded-sm text-center group hover:border-electric-blue/50 transition-colors">
              <Zap className="w-12 h-12 text-electric-blue mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-5xl font-black text-white mb-2">10<span className="text-3xl">x</span></h4>
              <p className="text-sm tracking-widest text-gray-500 uppercase font-bold mb-6">Deployment Speed</p>
              <p className="text-on-surface-variant text-sm break-keep leading-relaxed">고도화된 CI/CD 파이프라인 자동화로 개발 및 프로덕션 배포 주기를 혁신적으로 단축합니다.</p>
            </div>
            <div className="p-10 border border-outline-variant/30 bg-black/50 backdrop-blur-sm rounded-sm text-center group hover:border-white/50 transition-colors">
              <Shield className="w-12 h-12 text-white mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-5xl font-black text-white mb-2">Zero</h4>
              <p className="text-sm tracking-widest text-gray-500 uppercase font-bold mb-6">Trust Security</p>
              <p className="text-on-surface-variant text-sm break-keep leading-relaxed">모든 데이터 통신과 접근 권한을 철저히 검증하는 최고 수준의 제로 트러스트 보안 환경을 제공합니다.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-48 bg-black overflow-hidden" id="about">
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-10 md:opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent z-10 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10 md:hidden"></div>
          <img
            alt="Tech Diagram"
            className="w-full h-full object-cover grayscale brightness-50 mix-blend-screen"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxuEWKE8SJJQQCe4ce5iTp5_WL_2-iYpxlheLB19WMVrVfJgwZpQ2LMYXT98RTHBLycuABLGTu_CUGxY9KBcO48XnQOsPmPI81A1JZbW-6K0Zsjpu_N65YomqHwPFy6VRl6IhIR9flt55jXeF18yrB3lpVMsQ2-Is_ep5wI5xiTatEuQm_JfMSEWqcodoNaAUCW7gGM8ijs5bsyCPwD5bCrUmdLvYDkR2DnG-TH9pgQs9m8IpFS98SQcGyDW4_j3LngCasrJubafs"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-electric-blue mb-8 block font-bold">
              Our Philosophy
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-10 leading-[1.3] text-white break-keep">
              기술이 복잡할수록 <br />
              <span className="text-gray-400">사용자의 경험은 단순해야 합니다.</span>
            </h2>
            <p className="text-xl md:text-2xl text-on-surface-variant font-light leading-relaxed mb-16 break-keep">
              SAFFIR는 강력한 백엔드 기술력을 바탕으로, <br className="hidden md:block" />
              고객사가 비즈니스의 본질에만 집중할 수 있는 완벽한 환경을 만듭니다.
            </p>
            <div className="flex items-center gap-6">
              <div className="h-px flex-1 bg-gradient-to-r from-outline-variant/50 to-transparent"></div>
              <span className="text-xs tracking-[0.2em] uppercase text-gray-500 font-bold">
                The SAFFIR Standard
              </span>
            </div>
          </motion.div>

          {/* Core Values Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-16 relative z-20"
          >
            <div className="bg-surface-container-lowest/50 p-8 border border-white/5 rounded-sm backdrop-blur-sm">
              <Code2 className="w-10 h-10 text-neon-cyan mb-6" />
              <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">Radical Simplicity</h4>
              <p className="text-on-surface-variant leading-relaxed break-keep">
                우리는 불필요한 복잡성을 극도로 경계합니다. 가장 우아한 코드는 가장 단순한 코드이며, 이는 곧 유지보수의 용이성과 시스템의 절대적인 안정성으로 직결됩니다.
              </p>
            </div>
            <div className="bg-surface-container-lowest/50 p-8 border border-white/5 rounded-sm backdrop-blur-sm">
              <Cpu className="w-10 h-10 text-electric-blue mb-6" />
              <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">Future-Proof Engineering</h4>
              <p className="text-on-surface-variant leading-relaxed break-keep">
                당장 눈앞의 문제 해결을 넘어, 5년 후의 비즈니스 스케일업까지 고려한 아키텍처를 설계합니다. 기술 부채를 최소화하고 지속 가능한 성장을 돕습니다.
              </p>
            </div>
            <div className="md:col-span-2 bg-surface-container-lowest/50 p-8 md:p-12 border border-white/5 rounded-sm backdrop-blur-sm flex flex-col md:flex-row gap-8 items-start md:items-center">
              <Globe className="w-16 h-16 text-white shrink-0" />
              <div>
                <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">Global Standard Compliance</h4>
                <p className="text-on-surface-variant leading-relaxed break-keep max-w-4xl">
                  국내 시장을 넘어 글로벌 서비스로 도약할 수 있도록, 국제 웹 표준 및 데이터 보안 규정(GDPR, ISO 등)을 엄격하게 준수하는 글로벌 스케일의 인프라를 구축합니다.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-8 bg-surface-container-low relative" id="contact">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-neon-cyan mb-6 block font-bold">
              Let's Interface
            </span>
            <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter text-white">
              프로젝트 시작하기
            </h2>
            <p className="text-xl text-on-surface-variant max-w-md mx-auto break-keep leading-relaxed">
              새로운 도약을 준비하고 계신가요? <br />
              다음 프로젝트에 대한 상담을 지금 바로 신청하세요.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface p-10 md:p-14 shadow-2xl relative border border-white/5 rounded-sm"
          >
            <form className="space-y-12" onSubmit={async (e) => {
              e.preventDefault();
              setSending(true);
              const form = e.currentTarget;
              const name = (form.elements.namedItem('name') as HTMLInputElement).value;
              const email = (form.elements.namedItem('email') as HTMLInputElement).value;
              const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
              try {
                const res = await fetch('/api/contact', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ name, email, message }),
                });
                if (res.ok) {
                  setSent(true);
                  form.reset();
                } else {
                  alert('전송에 실패했습니다. 다시 시도해주세요.');
                }
              } catch {
                alert('서버 연결에 실패했습니다.');
              } finally {
                setSending(false);
              }
            }}>
              <div className="relative group">
                <input
                  name="name"
                  required
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-neon-cyan focus:outline-none text-white placeholder-gray-600 transition-all font-medium tracking-widest text-sm peer"
                  placeholder="FULL NAME"
                  type="text"
                />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-cyan transition-all duration-300 peer-focus:w-full"></span>
              </div>
              <div className="relative group">
                <input
                  name="email"
                  required
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-neon-cyan focus:outline-none text-white placeholder-gray-600 transition-all font-medium tracking-widest text-sm peer"
                  placeholder="EMAIL ADDRESS"
                  type="email"
                />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-cyan transition-all duration-300 peer-focus:w-full"></span>
              </div>
              <div className="relative group">
                <textarea
                  name="message"
                  required
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-neon-cyan focus:outline-none text-white placeholder-gray-600 transition-all font-medium tracking-widest text-sm resize-none peer"
                  placeholder="PROJECT BRIEF"
                  rows={4}
                ></textarea>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-cyan transition-all duration-300 peer-focus:w-full"></span>
              </div>
              <button type="submit" disabled={sending || sent} className="w-full py-5 bg-white text-black font-black text-sm hover:bg-neon-cyan hover:text-black transition-all duration-300 uppercase tracking-[0.2em] hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] rounded-sm disabled:opacity-50 disabled:cursor-not-allowed">
                {sent ? '전송 완료!' : sending ? '전송 중...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-16 px-8 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="text-2xl font-black text-white font-headline tracking-tighter mb-4">
                SAFFIR
              </div>
              <p className="text-sm text-gray-500 leading-relaxed break-keep">
                AI & SaaS 솔루션으로 비즈니스의 미래를 설계합니다.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold mb-6">Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">Home</a></li>
                <li><a href="#services" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">Services</a></li>
                <li><a href="#solutions" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">Solutions</a></li>
                <li><a href="#about" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">About</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold mb-6">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold mb-6">Contact</h4>
              <ul className="space-y-3">
                <li><a href="mailto:saffir.co@gmail.com" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">saffir.co@gmail.com</a></li>
                <li><a href="#contact" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors">프로젝트 문의하기</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600 font-medium">
              © 2025 SAFFIR. All rights reserved.
            </p>
            <p className="text-xs text-gray-700">
              Designed & Built by SAFFIR
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
