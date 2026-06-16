export default function Publications() {
  const publications = [
    {
      year: 2025,
      title: 'Learned Indexes for Efficient Querying on Knowledge Graphs',
      authors: 'Gaurav Dawra, Aanchal Gupta, Nandika Jain, Yogender Kumar, Jishnu Raj Parashar, Bapi Chatterjee, and Raghava Mutharaju',
      venue: '24th International Semantic Web Conference (ISWC)',
      pdfUrl: 'https://ceur-ws.org/Vol-4085/paper47.pdf',
    },
    {
      year: 2025,
      title: 'Federated Instrumental Variable Analysis via Federated Generalized Method of Moments',
      authors: 'Geetika, Somya Tyagi, and Bapi Chatterjee',
      venue: 'arxiv preprint arXiv:2505.21012',
      pdfUrl: 'https://arxiv.org/pdf/2505.21012',
    },
    {
      year: 2025,
      title: 'Painless Federated Learning: An Interplay of Line-Search and Extrapolation',
      authors: 'Geetika, Somya Tyagi, and Bapi Chatterjee',
      venue: 'arxiv preprint arXiv:2408.17145v2',
      pdfUrl: 'https://arxiv.org/pdf/2408.17145v2',
    },
    {
      year: 2025,
      title: 'Improved Coresets for Vertical Federated Learning: Regularized Linear and Logistic Regressions',
      authors: 'Supratim Shit, Gurmehak kaur Chadha, Surendra Kumar, and Bapi Chatterjee',
      venue: '42nd International Conference on Machine Learning (ICML)',
      pdfUrl: 'https://openreview.net/pdf?id=rCJNbDXkvC',
    },
    {
      year: 2025,
      title: 'Tutorial: Concurrent and Learned Data Structures',
      authors: 'Bapi Chatterjee and Sathya Peri',
      venue: '26th International Conference on Distributed Computing and Networking (ICDCN)',
      pdfUrl: 'https://dl.acm.org/doi/pdf/10.1145/3700838.3703693',
    },
    {
      year: 2024,
      title: 'Federated SGD with Local Asynchrony',
      authors: 'Bapi Chatterjee, Vyacheslav Kungurtsev, and Dan Alistarh',
      venue: '44th IEEE International Conference on Distributed Computing Systems (ICDCS)',
      pdfUrl: 'https://arxiv.org/pdf/2203.06638',
    },
    {
      year: 2024,
      title: 'Brief announcement: Lock-free Learned Search Data Structure',
      authors: 'Gaurav Bhardwaj, Bapi Chatterjee, Abhinav Sharma, Sathya Peri, and Siddharth Nayak',
      venue: 'The Symposium on Parallelism in Algorithms and Architectures (SPAA)',
      pdfUrl: 'https://arxiv.org/pdf/2308.11205',
    },
    {
      year: 2024,
      title: 'Tutorial: Distributed Machine Learning',
      authors: 'Bapi Chatterjee',
      venue: '25th International Conference on Distributed Computing and Networking (ICDCN)',
      pdfUrl: 'https://dl.acm.org/doi/pdf/10.1145/3631461.3632516',
    },
    {
      year: 2023,
      title: 'Wait-Free Updates and Range Search using Uruv',
      authors: 'Gaurav Bhardwaj, Abhay Jain, Bapi Chatterjee, and Sathya Peri',
      venue: 'Stabilization, Safety, and Security of Distributed Systems (SSS)',
      pdfUrl: 'https://arxiv.org/pdf/2307.14744',
    },
    {
      year: 2023,
      title: 'Learned Lock-free Search Data Structures',
      authors: 'Gaurav Bhardwaj, Bapi Chatterjee, Abhinav Sharma, Sathya Peri, and Siddharth Nayak',
      venue: 'arXiv preprint arXiv:2308.11205',
      pdfUrl: 'https://arxiv.org/pdf/2308.11205',
    },
    {
      year: 2022,
      title: 'Scaling the Wild: Decentralizing Hogwild!-style Shared-memory SGD',
      authors: 'Bapi Chatterjee, Vyacheslav Kungurtsev, and Dan Alistarh',
      venue: 'arXiv preprint arXiv:2203.06638',
      pdfUrl: 'https://arxiv.org/pdf/2203.06638',
    },
    {
      year: 2022,
      title: 'Non-blocking dynamic unbounded graphs with worst-case amortized bounds',
      authors: 'Bapi Chatterjee, Sathya Peri, Muktikanta Sa, and Komma Manogna',
      venue: 'International Conference on Principles of Distributed Systems (OPODIS)',
      pdfUrl: 'https://drops.dagstuhl.de/opus/volltexte/2022/15795/pdf/LIPIcs-OPODIS-2021-20.pdf',
    },
    {
      year: 2021,
      title: 'Brief announcement: Non-blocking dynamic unbounded graphs with worst-case amortized bounds',
      authors: 'Bapi Chatterjee, Sathya Peri, and Muktikanta Sa',
      venue: 'International Symposium on Distributed Computing (DISC)',
      pdfUrl: 'https://drops.dagstuhl.de/opus/volltexte/2021/14854/',
    },
    {
      year: 2021,
      title: 'Asynchronous Optimization Methods for Efficient Training of Deep Neural Networks with Guarantees',
      authors: 'Vyacheslav Kungurtsev, Malcolm Egan, Bapi Chatterjee, and Dan Alistarh',
      venue: 'AAAI Conference on Artificial Intelligence',
      pdfUrl: 'https://ojs.aaai.org/index.php/AAAI/article/view/16999/16806',
    },
    {
      year: 2021,
      title: 'Elastic consistency: A practical consistency model for distributed stochastic gradient descent',
      authors: 'Giorgi Nadiradze, Ilia Markov, Bapi Chatterjee, Vyacheslav Kungurtsev, and Dan Alistarh',
      venue: 'AAAI Conference on Artificial Intelligence',
      pdfUrl: 'https://ojs.aaai.org/index.php/AAAI/article/view/17092/16899',
    },
  ];

  // Group publications by year
  const publicationsByYear = publications.reduce((acc, pub) => {
    if (!acc[pub.year]) {
      acc[pub.year] = [];
    }
    acc[pub.year].push(pub);
    return acc;
  }, {});

  // Sort years in descending order
  const sortedYears = Object.keys(publicationsByYear).sort((a, b) => b - a);

  return (
    <div className="pt-32 pb-12 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
            Research Output
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">Publications</h1>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            Our research has been published in top-tier conferences and journals in machine learning, distributed systems, and databases.
          </p>
          
          {/* Download BibTeX Button */}
          <a
            href="https://dcll.iiitd.edu.in/bib/pubs.bib"
            download
            className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition"
          >
            <span>📥</span>
            Download BibTeX
          </a>
        </div>

        {/* Publications by Year */}
        <div className="space-y-12">
          {sortedYears.map((year) => (
            <div key={year}>
              {/* Year Header */}
              <h2 className="text-3xl font-bold mb-6 text-slate-900 pb-4 border-b-2 border-purple-600">
                {year}
              </h2>

              {/* Publications in this year */}
              <div className="space-y-6">
                {publicationsByYear[year].map((pub, index) => (
                  <div
                    key={`${year}-${index}`}
                    className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-purple-600/50 hover:shadow-md transition"
                  >
                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug">
                      {pub.title}
                    </h3>

                    {/* Authors */}
                    <p className="text-slate-700 text-sm mb-3">
                      {pub.authors}
                    </p>

                    {/* Venue and PDF Link */}
                    <div className="flex flex-col md:flex-row md:items-center gap-3 text-sm">
                      <span className="text-slate-600 font-medium">{pub.venue}</span>
                      <span className="hidden md:block text-slate-300">•</span>
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-700 font-bold transition"
                      >
                        📄 PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
