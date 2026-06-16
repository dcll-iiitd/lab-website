import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function LearnedDataStructures() {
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
                        Learned Data Structures
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Learned data structures use machine learning techniques to improve the performance of queries and operations, replacing handcrafted heuristics with models trained on workload patterns.
                    </p>
                </div>

                <div className="prose prose-lg max-w-none">
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Overview</h2>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Instead of using fixed, general-purpose data structures, learned data structures adapt to specific workload patterns using machine learning. This approach can significantly improve query latency and resource utilization.
                        </p>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Our research explores how to design, analyze, and optimize data structures that learn from access patterns, maintaining theoretical guarantees while achieving practical performance improvements.
                        </p>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Key Research Areas</h2>
                        <ul className="space-y-4">
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Learned Indexes:</strong> ML-based index structures that predict data locations better than traditional B-trees.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Adaptive Hashing:</strong> Hash tables that learn and adapt to workload distributions.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>ML-Enhanced Sorting:</strong> Sorting algorithms that exploit data patterns for faster execution.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Query Optimization:</strong> Using learned models to optimize query execution paths.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Applications</h2>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Learned data structures benefit many domains:
                        </p>
                        <ul className="space-y-3 text-slate-700">
                            <li>• Databases: Faster query execution in production databases</li>
                            <li>• Search Engines: Improved ranking and retrieval</li>
                            <li>• Cache Optimization: Better cache hit rates</li>
                            <li>• Embedded Systems: Optimized structures for resource-constrained devices</li>
                        </ul>
                    </div>

                    <div className="bg-purple-600/10 border border-purple-600/30 p-8 rounded-2xl">
                        <h2 className="text-2xl font-bold mb-4 text-purple-600">Learn More</h2>
                        <p className="text-slate-700 mb-4">
                            Check out our publications and projects related to Learned Data Structures.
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
