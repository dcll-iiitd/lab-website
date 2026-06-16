import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function DistributedMachineLearning() {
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
                        Distributed Machine Learning
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Distributed machine learning (DML) utilizes multiple computers to collaboratively train a single machine learning model, enabling the training of massive foundational models at scale.
                    </p>
                </div>

                <div className="prose prose-lg max-w-none">
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Overview</h2>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Distributed Machine Learning is the foundation for training modern large language models and deep neural networks at scale. By distributing training across multiple GPUs, TPUs, and computing nodes, we can train models with billions of parameters in reasonable timeframes.
                        </p>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Our research focuses on developing communication-efficient algorithms, optimal synchronization strategies, and methods to minimize training time while maintaining model quality.
                        </p>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Key Research Areas</h2>
                        <ul className="space-y-4">
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Distributed Training Algorithms:</strong> Optimized gradient descent variants for distributed settings.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Communication Optimization:</strong> Gradient compression, quantization, and aggregation techniques.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Parameter Servers:</strong> Scalable architectures for managing model parameters across clusters.</span>
                            </li>
                            <li className="text-slate-700 flex gap-3">
                                <span className="text-purple-600 font-bold">•</span>
                                <span><strong>Synchronization Strategies:</strong> Asynchronous and hybrid approaches to reduce idle time.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
                        <h2 className="text-3xl font-bold mb-6 text-slate-900">Applications</h2>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Distributed ML enables training of models that would be impossible on single machines:
                        </p>
                        <ul className="space-y-3 text-slate-700">
                            <li>• Large Language Models: Training GPT-scale models with trillions of parameters</li>
                            <li>• Computer Vision: Training models on massive image datasets</li>
                            <li>• Recommendation Systems: Processing billions of user interactions</li>
                            <li>• Scientific Computing: Training models on massive scientific datasets</li>
                        </ul>
                    </div>

                    <div className="bg-purple-600/10 border border-purple-600/30 p-8 rounded-2xl">
                        <h2 className="text-2xl font-bold mb-4 text-purple-600">Learn More</h2>
                        <p className="text-slate-700 mb-4">
                            Check out our publications and projects related to Distributed Machine Learning.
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
