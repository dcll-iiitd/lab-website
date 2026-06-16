import { Cpu, ShieldCheck, Database } from 'lucide-react';

export default function ResearchPillars() {
  const pillars = [
    {
      icon: Cpu,
      title: 'Distributed ML',
      description: 'Theory and engineering of scalable algorithms for training massive foundational models.',
    },
    {
      icon: ShieldCheck,
      title: 'Federated Learning',
      description: 'Privacy-preserving decentralized learning protocols for heterogeneous clusters and edge devices.',
    },
    {
      icon: Database,
      title: 'Concurrent Systems',
      description:
        'Optimizing data structures for high-concurrency environments with queries powered by machine learning models.',
    },
  ];

  return (
    <section id="research" className="py-32 max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-4xl font-bold mb-4 italic">Research Pillars</h2>
          <div className="w-24 h-1.5 bg-purple-600"></div>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {pillars.map((pillar, index) => (
          <div key={index} className="bg-white p-10 border border-slate-200 rounded-3xl card-hover">
            <div className="w-14 h-14 bg-purple-600/10 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <pillar.icon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 uppercase tracking-tight">{pillar.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{pillar.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
