import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function ConcurrentDataStructures() {
    return (
        <div className="pt-32 pb-12 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-6">
                <Link to="/research" className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 transition">
                    <ArrowLeft size={20} />
                    Back to Research Topics
                </Link>

                <div className="mb-12">
                    <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
                        Research Topic
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-slate-900">
                        Concurrent Data Structures
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Concurrent data structures are designed to handle simultaneous access and modification by multiple threads while maintaining correctness, consistency, and performance in multi-core and multi-processor systems.
                    </p>
                </div>

                <div className="prose prose-lg max-w-none">
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Overview</h2>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            As multi-core processors become ubiquitous, designing efficient concurrent data structures is critical for system performance. These structures must balance thread safety, minimal contention, and cache efficiency.
                        </p>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Our research combines classical concurrent data structure design with modern optimization techniques, including machine learning approaches to adapt to access patterns and reduce contention.
                        </p>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Key Research Areas</h2>
                        <ul className="space-y-4">
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Lock-Free Structures:</strong> Algorithms that avoid locks for maximum parallelism.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Contention Reduction:</strong> Techniques to minimize thread conflicts and cache invalidation.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>NUMA-Aware Structures:</strong> Designs optimized for non-uniform memory access architectures.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>ML-Enhanced Concurrency:</strong> Using machine learning to optimize synchronization and load balancing.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Applications</h2>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Efficient concurrent data structures are essential for:
                        </p>
                        <ul className="space-y-3 text-slate-700">
                            <li>• Databases: High-concurrency transaction processing</li>
                            <li>• In-Memory Caches: Thread-safe caching with minimal overhead</li>
                            <li>• Distributed Systems: Efficient inter-node communication</li>
                            <li>• Real-Time Systems: Predictable latency under concurrent access</li>
                        </ul>
                    </div>

                    <div className="bg-purple-600/10 border border-purple-600/30 p-8 rounded-2xl">
                        <h2 className="text-2xl font-bold mb-4 text-purple-600">Learn More</h2>
                        <p className="text-slate-700 mb-4">
                            Check out our publications and projects related to Concurrent Data Structures.
                        </p>
                        <Link to="/publications" className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition">
                            View Publications
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
