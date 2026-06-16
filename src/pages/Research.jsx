// export default function Research() {
//   const researchTopics = [
//     {
//       title: 'Distributed Machine Learning at Scale',
//       description:
//         'Developing theoretical foundations and practical systems for training large foundational models across distributed clusters. We focus on communication-efficient algorithms, gradient compression, and optimal parameter server designs.',
//       areas: ['Distributed Training', 'Parameter Servers', 'Gradient Compression', 'Asynchronous SGD'],
//     },
//     {
//       title: 'Privacy-Preserving Federated Learning',
//       description:
//         'Creating decentralized learning protocols that protect data privacy while maintaining model performance. Our work includes differential privacy integration, secure aggregation, and heterogeneous data handling.',
//       areas: ['Federated Averaging', 'Differential Privacy', 'Secure Aggregation', 'Non-IID Data'],
//     },
//     {
//       title: 'Learned Data Structures',
//       description:
//         'Optimizing concurrent data structures by learning access patterns. We design B-trees, hash tables, and skip lists that adapt to workloads using machine learning.',
//       areas: ['Learned Indexes', 'Adaptive Hashing', 'ML-Enhanced Structures', 'Concurrency Control'],
//     },
//     {
//       title: 'Decentralized Learning Systems',
//       description:
//         'Building systems for edge computing and IoT environments where devices learn collaboratively without central coordination.',
//       areas: ['Peer-to-Peer Learning', 'Edge Computing', 'Gossip Protocols', 'Byzantine Resilience'],
//     },
//   ];

//   return (
//     <div className="pt-32 pb-12 min-h-screen bg-white">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="mb-16">
//           <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
//             Our Focus Areas
//           </div>
//           <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">Research Topics</h1>
//           <p className="text-slate-600 text-lg leading-relaxed">
//             Our work focuses on distributed computing methods applied to scalable machine learning i.e. Distributed Computing for Machine Learning (DC4ML). We also employ machine learning techniques to scale distributed computing algorithms, particularly, shared-memory based concurrent data structures – Machine Learning for Distributed Computing (ML4DC). Check out the specific topics for more detail.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           {researchTopics.map((topic, index) => (
//             <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
//               <h3 className="text-2xl font-bold mb-4 text-purple-600">{topic.title}</h3>
//               <p className="text-slate-700 mb-6 leading-relaxed">{topic.description}</p>
//               <div className="flex flex-wrap gap-2">
//                 {topic.areas.map((area, idx) => (
//                   <span
//                     key={idx}
//                     className="px-3 py-1 bg-purple-600/10 text-purple-600 text-xs font-bold rounded-full uppercase tracking-tight"
//                   >
//                     {area}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }






import { Link } from 'react-router-dom';

export default function Research() {
  const researchTopics = [
    {
      id: 'federated-learning',
      title: 'Federated Learning',
      description: 'Federated Learning, emerged as a special case of Distributed Machine Learning, is now an establis...',
      slug: 'federated-learning',
    },
    {
      id: 'distributed-machine-learning',
      title: 'Distributed Machine Learning',
      description: 'Distributed machine learning (DML) utilizes multiple computers to collaboratively train a single ...',
      slug: 'distributed-machine-learning',
    },
    {
      id: 'learned-data-structures',
      title: 'Learned Data Structures',
      description: 'Learned data structures use machine learning techniques to improve the performance of queries. Tr...',
      slug: 'learned-data-structures',
    },
    {
      id: 'concurrent-data-structures',
      title: 'Concurrent Data Structures',
      description: 'Concurrent data structures are designed to handle simultaneous access and modification by multipl...',
      slug: 'concurrent-data-structures',
    },
  ];

  return (
    <div className="pt-32 pb-12 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
            Our Focus Areas
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">Research Topics</h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Our work focuses on distributed computing methods applied to scalable machine learning i.e. Distributed Computing for Machine Learning (DC4ML). We also employ machine learning techniques to scale distributed computing algorithms, particularly, shared-memory based concurrent data structures – Machine Learning for Distributed Computing (ML4DC). Check out the specific topics for more detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {researchTopics.map((topic) => (
            <Link
              key={topic.id}
              to={`/researchtopics/${topic.slug}`}
              className="group"
            >
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-purple-600 hover:shadow-lg transition-all duration-300 h-full">
                <h3 className="text-2xl font-bold mb-4 text-purple-600 group-hover:text-purple-700 transition">
                  {topic.title}
                </h3>
                <p className="text-slate-700 leading-relaxed group-hover:text-slate-900 transition">
                  {topic.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
