import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Linkedin, ExternalLink } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function TeamMemberDetail() {
    // const navigate = useNavigate();
    const { slug } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const member = location.state?.member;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    // Complete member data for all PhD and M.Tech students
    const teamMembersData = {
        'surendra-bishnoi': {
            name: 'Surendra Bishnoi',
            role: 'PhD Student',
            image: '/images/team/surendra.jpg',
            description: 'PhD student working on the design and analysis of coreset construction algorithms for federated learning',
            bio: 'Surendra is a PhD student whose research focuses on coreset construction for federated learning. His work emphasizes the design of efficient and scalable coreset selection algorithms, along with the theoretical analysis of their convergence properties and size of the coreset, time complexity and privacy guarantees.',
            expertise:['Coreset','Federated Learning', 'Optimization', 'Convergence Analysis', 'Communication Efficiency'],
            link: 'https://dcll.iiitd.edu.in/team/surendra/',
            linkedin: 'https://www.linkedin.com/in/surendra-bishnoi-a549a6247',
        },
        'geetika': {
            name: 'Geetika',
            role: 'PhD Student',
            image: '/images/team/geetika.png',
            description: 'PhD student focusing on mathematical optimization in federated learning.',
            bio: 'Geetika is working in machine learning theory, with a focus on optimization algorithms for federated learning and their convergence analysis under heterogeneity and communication constraints. Her research includes the design and theoretical analysis of federated optimization methods. She is also exploring statistical inference-based frameworks in federated settings.',
            expertise: ['Federated Learning', 'Mathematical Optimization', 'Convergence Analysis', 'Asynchronous Algorithms', 'Statistical Inference'],
            link: 'https://dcll.iiitd.edu.in/team/geetika/',
            linkedin: 'https://www.linkedin.com/in/geetika-185b0a157',
        },
        'deeksha-joshi': {
            name: 'Deeksha Joshi',
            role: 'PhD Student',
            image: '/images/team/deeksha.jpg',
            description: 'PhD student working on learned data structures and their application in distributed systems.',
            bio: 'Deeksha is exploring the intersection of machine learning and data structures, particularly focusing on learned indexes and adaptive data structures for improving query performance in distributed environments. Her research aims to leverage machine learning models to optimize traditional database operations and improve end-to-end query performance.',
            expertise: ['Learned Data Structures', 'Index Structures', 'Query Optimization', 'Machine Learning', 'Database Systems'],
            link: 'https://dcll.iiitd.edu.in/team/deeksha/',
            linkedin: 'https://www.linkedin.com/in/deeksha-joshi-6b0b32227/',
        },
        'saurav-awasthi': {
            name: 'Saurav Awasthi',
            role: 'PhD Student',
            image: '/images/team/saurav.jpg',
            description: 'PhD student researching quantum algorithms in machine learning and optimisation.',
            bio: 'Saurav’s research focuses on the intersection of quantum computing and machine learning, with an emphasis on quantum algorithms for optimization. He explores multiple paradigms in Quantum Machine Learning, particularly the development and analysis of quantum optimization methods and their applications to machine learning in federated and distributed settings.',
            expertise: ['Quantum Computing', 'Quantum Machine Learning', 'Convergence Theory', 'Quantum Optimisation Algorithms', 'Variational Algorithms'],
            link: 'https://dcll.iiitd.edu.in/team/saurav/',
            linkedin: 'https://www.linkedin.com/in/saurav-awasthi/',
        },
        'anant-jain': {
            name: 'Anant Jain',
            role: 'PhD Student',
            image: '/images/team/anant.jpeg',
            description: 'PhD student specializing in Large Language Models, Quantum ML, and Decentralized systems.',
            bio: 'I’m a PhD researcher working at the intersection of LLMs, Quantum Machine Learning, and Blockchain-enabled AI systems, with hands-on experience building and fine-tuning large models. I’ve developed LLMs for Solidity code generation, worked on federated and bilingual reasoning models. Winner of national and global hackathons (ETHGlobal, Delhi Police Hackathon) and a Top-5 Microsoft Learn Student Ambassador, driven to build scalable, real-world AI systems.',
            expertise: [ 'Large Language Models', 'Optimisation in LLMs', 'Quantum Machine Learning', 'Smart Contracts', 'Blockchain'],
            link: 'https://dcll.iiitd.edu.in/team/anant/',
            linkedin: 'https://www.linkedin.com/in/anant-jain-bb49b9205/',
        },
        'gauranshi-gupta': {
            name: 'Gauranshi Gupta',
            role: 'PhD Student',
            image: '/images/team/gauranshi.jpeg',
            description: 'PhD researcher building LLMs, federated AI, and decentralized systems.',
            bio: 'Gauranshi Gupta is a PhD researcher in Federated Learning and Blockchain at IIIT Delhi with a background in AI, distributed systems, and decentralized technologies. She has hands-on experience as a research intern and blockchain developer in academic labs, including Infosys CAI, IIIT Delhi, and Quranium. Her work focuses on LLMs, blockchain consensus design, and secure AI systems. Gauranshi has authored multiple publications, including patented cryptographic work SHARAG-256, and is contributing to large-scale LLM training with data and model parallelization. She has hands-on experience in applied research, open-source development, and competitive hackathons including ETHGlobal, and Uniswap Hook Incubator.',
            expertise: ['Federated Learning', 'Blockchain Consensus & Distributed Learning Systems', 'AI + Blockchain', 'LLMs', 'Optimisation in LLMs', 'Smart Contracts & DeFi Systems'],
            link: 'https://dcll.iiitd.edu.in/team/gauranshi/',
            linkedin: 'https://www.linkedin.com/in/gauranshi-gupta-414865227/',
        },
        'varun-gambhir': {
            name: 'Varun Gambhir',
            role: 'M.Tech. Student',
            image: '/images/team/varun.jpeg',
            description: 'M.Tech student working on scalable machine learning systems and distributed training frameworks.',
            bio: 'Varun Gambhir is an M.Tech student at IIIT Delhi and a researcher at the Distributed Computing and Learning Lab (DCLL). His work centers on developing machine learning frameworks for efficient distributed training of large models on multi-node HPC systems. He has hands-on experience with continued pretraining, fine-tuning, and inference optimization of large language models, and is interested in bridging distributed systems, large-scale optimization, and practical deployment of ML systems.',
            expertise: ['Distributed Training', 'Large Language Models', 'Machine Learning Systems', 'Agentic AI', 'High-Performance Computing'],
            link: 'https://dcll.iiitd.edu.in/team/varun/',
            linkedin: 'https://www.linkedin.com/in/varun-gambhir-903b741b0',
        },
        'somshekar-m': {
            name: 'Somshekar M.',
            role: 'M.Tech. Student',
            image: '/images/team/somshekar.jpeg',
            description: 'Somshekar M is an M.Tech student at IIIT Delhi specializing in Machine Learning and a researcher at the Distributed Computing and Learning Lab (DCLL).',
            bio: ' Somshekar is an M.Tech student at IIIT Delhi and a research associate in the Distributed Computing and Learning Laboratory (DCLL). His research focuses on architecting scalable machine learning infrastructures for optimized parallel training of massive neural networks across  high-performance computing (HPC) clusters. He possesses practical expertise in iterative pretraining continuation, parameter-efficient fine-tuning, and latency-aware inference acceleration for large-scale language models (LLMs), with a keen emphasis on integrating distributed systems paradigms and real-world orchestration of ML pipelines.',
            expertise: ['Distributed Learning', 'Large Language Models', 'Natural Language Processing', 'Agentic AI', 'Machine Learning'],
            link: 'https://dcll.iiitd.edu.in/team/somshekar/',
            linkedin: 'https://www.linkedin.com/in/somshekar-m',
        },
        'ankur-bohra': {
            name: 'Ankur Bohra',
            role: 'B.Tech. Student',
            image: '/images/team/',
            description: 'B.Tech student exploring distributed learning systems and optimization techniques.',
            bio: 'Somshekar is researching practical implementations of distributed machine learning algorithms. His work includes developing efficient communication protocols and studying the impact of system heterogeneity on learning performance. He focuses on understanding real-world challenges in deploying distributed learning systems and developing practical solutions that bridge the gap between theory and practice.',
            expertise: ['Distributed Learning', 'Communication Efficiency', 'System Design', 'Optimization', 'Heterogeneous Systems'],
            link: 'https://dcll.iiitd.edu.in/team/somshekar/',
            linkedin: 'https://www.linkedin.com/in/somshekar-m',
        },
        'dikshant-agarwal': {
            name: 'Dikshant Agarwal',
            role: 'B.Tech. Student',
            image: '/images/team/',
            description: 'B.Tech student exploring distributed learning systems and optimization techniques.',
            bio: 'Somshekar is researching practical implementations of distributed machine learning algorithms. His work includes developing efficient communication protocols and studying the impact of system heterogeneity on learning performance. He focuses on understanding real-world challenges in deploying distributed learning systems and developing practical solutions that bridge the gap between theory and practice.',
            expertise: ['Distributed Learning', 'Communication Efficiency', 'System Design', 'Optimization', 'Heterogeneous Systems'],
            link: 'https://dcll.iiitd.edu.in/team/somshekar/',
            linkedin: 'https://www.linkedin.com/in/somshekar-m',
        },
        'samridh-gupta': {
            name: 'Samridh Gupta',
            role: 'B.Tech. Student',
            image: '/images/team/',
            description: 'B.Tech student exploring distributed learning systems and optimization techniques.',
            bio: 'Somshekar is researching practical implementations of distributed machine learning algorithms. His work includes developing efficient communication protocols and studying the impact of system heterogeneity on learning performance. He focuses on understanding real-world challenges in deploying distributed learning systems and developing practical solutions that bridge the gap between theory and practice.',
            expertise: ['Distributed Learning', 'Communication Efficiency', 'System Design', 'Optimization', 'Heterogeneous Systems'],
            link: 'https://dcll.iiitd.edu.in/team/somshekar/',
            linkedin: 'https://www.linkedin.com/in/somshekar-m',
        },
        'yash-bhardwaj': {
            name: 'Yash Bhardwaj',
            role: 'B.Tech. Student',
            image: '/images/team/yash.jpg',
            description: 'B.Tech student exploring distributed learning systems and optimization techniques.',
            bio: 'Somshekar is researching practical implementations of distributed machine learning algorithms. His work includes developing efficient communication protocols and studying the impact of system heterogeneity on learning performance. He focuses on understanding real-world challenges in deploying distributed learning systems and developing practical solutions that bridge the gap between theory and practice.',
            expertise: ['Distributed Learning', 'Communication Efficiency', 'System Design', 'Optimization', 'Heterogeneous Systems'],
            link: 'https://dcll.iiitd.edu.in/team/somshekar/',
            linkedin: 'https://www.linkedin.com/in/somshekar-m',
        },
        'lipsa-priyadarsinee': {
            name: 'Lipsa Priyadarsinee',
            role: 'Postdoctoral Fellow',
            image: '/images/team/Lipsa.jpeg',
            description: 'Postdoctoral researcher working at the intersection of computational biology, peptide therapeutics, and artificial intelligence.',
            bio: 'Lipsa is researching the application of large language models, generative AI, and machine learning to biomedical data, with a focus on peptide-based drug discovery and gene expression analysis.Her work focuses on integrating AI models with biological data to understand structure–function relationships and enable data-driven therapeutic design.',
            expertise: ['Computational Biology', 'Large Language Models', 'Generative AI', 'Machine Learning for Biomedical Data', 'Structural Biology', 'Computer-Aided Drug Design (CADD)' , 'Software Development', 'Transcriptomic Data Analysis'],
            link: 'https://dcll.iiitd.edu.in/team/somshekar/',
            linkedin: 'https://www.linkedin.com/in/lipsa-priyadarsinee-ph-d-318103174/',
        },
        'nishit-jain': {
            name: 'Nishit Jain',
            role: 'M.Tech. Student',
            image: '/images/team/nishit.jpg',
            description: 'An M.Tech CSE Research student wokring on Vector Databases and Concurrent Datastructures at the Distributed Computing and Learning Lab (DCLL).',
            bio: ' Nishit is an M.Tech CSE Research student wokring on Vector Databases and Concurrent Datastructures at the Distributed Computing and Learning Lab (DCLL).',
            expertise: ['Vector Databases', 'Large Language Models', 'Concurrent Datastructures', 'Agentic AI', 'Machine Learning'],
            link: 'https://dcll.iiitd.edu.in/team/nishit/',
            linkedin: 'https://www.linkedin.com/in/nishitjain07/',
        },
    };

    // Get member data from slug or from location state
    const memberData = teamMembersData[slug] || member;

    if (!memberData) {
        return (
            <div className="pt-32 pb-12 min-h-screen bg-white">
                <div className="max-w-4xl mx-auto px-6">
                    <button
                        onClick={() => navigate('/team')}
                        className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 transition font-bold uppercase text-sm tracking-widest"
                    >
                        <ArrowLeft size={20} />
                        Back to Team
                    </button>
                    <div className="text-center py-12">
                        <h2 className="text-2xl font-bold text-slate-900">Member not found</h2>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-12 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-6">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/team')}
                    className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 transition font-bold uppercase text-sm tracking-widest"
                >
                    <ArrowLeft size={20} />
                    Back to Team
                </button>

                {/* Member Header */}
                <div className="bg-gradient-to-br from-purple-600/10 to-purple-600/5 rounded-2xl border border-purple-600/20 p-8 mb-12">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Image */}
                        <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-purple-600/20 to-purple-600/10 flex items-center justify-center overflow-hidden border-4 border-purple-600/30 flex-shrink-0">
                            {memberData.image ? (
                                <img
                                    src={memberData.image}
                                    alt={memberData.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-6xl">👤</span>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
                                {memberData.name}
                            </h1>
                            <p className="text-2xl text-purple-600 font-semibold mb-4">
                                {memberData.role}
                            </p>
                            <p className="text-slate-700 text-lg leading-relaxed mb-6">
                                {memberData.description}
                            </p>

                            {/* Links */}
                            <div className="flex flex-wrap gap-4">
                                {/* {memberData.link && memberData.link !== '#' && (
                                    <a
                                        href={memberData.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition"
                                    >
                                        View Profile
                                        <ExternalLink size={18} />
                                    </a>
                                )} */}
                                {memberData.linkedin && memberData.linkedin !== '#' && (
                                    <a
                                        href={memberData.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                                    >
                                        <Linkedin size={18} />
                                        LinkedIn
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bio Section */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 pb-4 border-b-2 border-purple-600">
                        About
                    </h2>
                    <p className="text-slate-700 text-lg leading-relaxed">
                        {memberData.bio}
                    </p>
                </div>

                {/* Expertise Section */}
                {memberData.expertise && memberData.expertise.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6 pb-4 border-b-2 border-purple-600">
                            Research Interests & Expertise
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {memberData.expertise.map((skill, idx) => (
                                <div
                                    key={idx}
                                    className="bg-gradient-to-br from-purple-600/10 to-slate-50 p-4 rounded-lg border border-purple-600/20 hover:border-purple-600/50 transition"
                                >
                                    <div className="flex items-start gap-3">
                                        <span className="text-purple-600 text-xl font-bold mt-1 flex-shrink-0">→</span>
                                        <div>
                                            <p className="font-bold text-slate-900">{skill}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Collaboration Section */}
                {/* <div className="mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 pb-4 border-b-2 border-purple-600">
                        Want to Collaborate?
                    </h2>
                    <p className="text-slate-700 mb-6 text-lg">
                        Interested in working on related topics? Feel free to reach out or explore our ongoing research projects.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:border-purple-600/50 transition">
                            <h3 className="font-bold text-slate-900 mb-2">Research Topics</h3>
                            <p className="text-slate-600 text-sm">
                                Explore ongoing research projects and available opportunities in the lab.
                            </p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:border-purple-600/50 transition">
                            <h3 className="font-bold text-slate-900 mb-2">Get in Touch</h3>
                            <p className="text-slate-600 text-sm">
                                Reach out to us for internships, collaborations, or research discussions.
                            </p>
                        </div>
                    </div>
                </div> */}

                {/* CTA Section */}
                {/* <div className="bg-gradient-to-br from-purple-600/10 to-purple-600/5 border border-purple-600/20 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                        Interested in Our Research?
                    </h3>
                    <p className="text-slate-700 mb-6 text-lg">
                        We're always looking for talented researchers and students. Feel free to reach out to discuss potential collaborations or join our team.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700 transition inline-flex items-center gap-2"
                    >
                        Contact Lab
                        <ExternalLink size={18} />
                    </button>
                </div> */}

                {/* Related Members Section */}
                <div className="mt-16 pt-12 border-t-2 border-slate-200">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">
                        Explore the Team
                    </h2>
                    <button
                        onClick={() => navigate('/team')}
                        className="text-purple-600 hover:text-purple-700 font-bold text-lg transition flex items-center gap-2"
                    >
                        ← Back to All Team Members
                    </button>
                </div>
            </div>
        </div>
    );
}
