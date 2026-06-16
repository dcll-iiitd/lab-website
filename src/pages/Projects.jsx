export default function Projects() {
  const projects = [
    {
      title: 'Federated Learning Framework',
      status: 'Active',
      description:
        'Building an open-source framework for federated learning with support for heterogeneous devices and non-IID data distributions.',
      technologies: ['PyTorch', 'Python', 'Distributed Systems'],
    },
    {
      title: 'Distributed LLM Training',
      status: 'Active',
      description:
        'Developing efficient algorithms for training large language models across multiple GPUs and TPUs with minimal communication overhead.',
      technologies: ['PyTorch', 'CUDA', 'Distributed Computing'],
    },
    {
      title: 'Learned Index Structures',
      status: 'Active',
      description:
        'Creating adaptive B-tree and hash table implementations that use ML models to predict optimal access patterns and reduce query latency.',
      technologies: ['C++', 'Python', 'TensorFlow', 'Machine Learning'],
    },
    {
      title: 'Decentralized Consensus Protocol',
      status: 'Active',
      description:
        'Designing Byzantine-resilient consensus protocols optimized for decentralized learning environments with asynchronous communications.',
      technologies: ['Rust', 'Cryptography', 'Distributed Systems'],
    },
    {
      title: 'Privacy-Preserving Analytics',
      status: 'Active',
      description:
        'Implementing differential privacy mechanisms for real-time data analytics in federated environments while maintaining accuracy.',
      technologies: ['Python', 'Differential Privacy', 'Statistics'],
    },
    {
      title: 'Quantum Machine Learning',
      status: 'Research',
      description:
        'Exploring quantum circuits for distributed ML algorithms and developing quantum-safe cryptographic protocols for federated systems.',
      technologies: ['Qiskit', 'Quantum Computing', 'Python'],
    },
  ];

  const getStatusColor = (status) => {
    return status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  };

  return (
    <div className="pt-32 pb-12 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
            Current Work
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">Active Projects</h1>
          <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
            Our lab is actively working on multiple projects spanning distributed systems, federated learning, and
            machine learning optimization.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-slate-200 card-hover">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-slate-900 flex-1">{project.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
              <p className="text-slate-700 mb-6 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg uppercase tracking-tight"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
