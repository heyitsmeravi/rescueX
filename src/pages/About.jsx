import React from 'react';
import {
  Info,
  Cpu,
  Radio,
  Server,
  Sparkles,
  CheckCircle2,
  Code2,
  Layers,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const About = () => {
  const techFrontend = [
    'React 19 & Vite',
    'TailwindCSS v4',
    'Framer Motion Animations',
    'Recharts Realtime Stream',
    'React Leaflet (OpenStreetMap)',
    'Lucide React Icon System'
  ];

  const techIoT = [
    'ESP32 Dual-Core Microcontroller',
    'SIM800L Quad-Band GSM/GPRS Modem',
    'NEO-6M Precision GPS Module',
    'ADXL345 3-Axis Accelerometer',
    'MPU6050 6-DOF Gyroscope Sensor',
    'Arduino C++ Firmware Gateway'
  ];

  const techBackend = [
    'Node.js & Express.js REST API',
    'MongoDB Telemetry Database',
    'Socket.IO Real-time WebSockets',
    'Mosquitto MQTT IoT Broker',
    'Firebase Cloud Messaging (FCM)',
    'Supabase Telematics Storage'
  ];

  const futureFeatures = [
    { title: 'AI Accident Risk Prediction', desc: 'Predictive machine learning model assessing crash probability from road curvature & acceleration data.' },
    { title: 'Driver Drowsiness Computer Vision', desc: 'Realtime camera feed processing detecting eye closures and yawning via OpenCV.' },
    { title: 'Cloud Telematics Analytics Platform', desc: 'Big-data telemetry pipeline for historical driving behavior & fleet health scoring.' },
    { title: 'Direct Hospital ER Integration', desc: 'Instant API webhooks directly notifying trauma center emergency room triage desks.' },
    { title: 'Police Highway Patrol Dispatch', desc: 'Automated dispatching of nearest highway patrol units with live vehicle tracking.' },
    { title: 'Multi-Vehicle Live Fleet Monitoring', desc: 'Enterprise fleet dashboard tracking thousands of smart vehicles on a unified GIS map.' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 sm:p-8 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl shadow-xl shadow-blue-950/80">
            <Radio className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/30">
                FINAL YEAR ENGINEERING PROJECT
              </span>
              <span className="text-xs font-mono text-slate-400">v2.4.0</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider mt-1">
              ACCIDENT SAFETY DETECTION SYSTEM
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              IoT-Based Smart Vehicle Safety Detection & Automated Emergency Dispatch Platform
            </p>
          </div>
        </div>
      </div>

      {/* Overview Card */}
      <div className="glass-card p-6 space-y-3">
        <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Project Abstract & Architecture
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The <strong>Accident Safety Detection System</strong> is a state-of-the-art IoT emergency telematics platform designed to drastically reduce emergency response times during vehicular accidents. Built around an <strong>ESP32 microcontroller</strong> embedded with 3-axis accelerometers, gyroscopes, GPS receivers, and a SIM800L GSM modem, the system continuously monitors vehicle dynamics. When severe impact, tilt, or rollover thresholds are breached, the platform automatically triggers an automated emergency sequence: broadcasting SMS alerts with live GPS coordinates, placing priority voice calls to emergency dispatch centers (112) and family contacts, and pinpointing the nearest hospital trauma units on an interactive GIS map.
        </p>
      </div>

      {/* Tech Stack Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Frontend Stack */}
        <div className="glass-card p-6 space-y-4">
          <h4 className="text-xs font-black uppercase text-blue-400 tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Code2 className="w-4 h-4" /> Frontend Platform
          </h4>
          <ul className="space-y-2 text-xs font-mono text-slate-300">
            {techFrontend.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* IoT Hardware Stack */}
        <div className="glass-card p-6 space-y-4">
          <h4 className="text-xs font-black uppercase text-indigo-400 tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Cpu className="w-4 h-4" /> IoT & Hardware Layer
          </h4>
          <ul className="space-y-2 text-xs font-mono text-slate-300">
            {techIoT.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Target Backend Integration Stack */}
        <div className="glass-card p-6 space-y-4">
          <h4 className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Server className="w-4 h-4" /> Cloud & Target Backend
          </h4>
          <ul className="space-y-2 text-xs font-mono text-slate-300">
            {techBackend.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Future Roadmap Section */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Future System Roadmap & Innovations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {futureFeatures.map((feat) => (
            <div key={feat.title} className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
              <h5 className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                {feat.title}
              </h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
