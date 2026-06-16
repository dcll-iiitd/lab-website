import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function FederatedLearning() {
  return (
    <div className="pt-32 pb-12 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <Link
          to="/research"
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 transition"
        >
          <ArrowLeft size={20} />
          Back to Research Topics
        </Link>

        {/* Blog Header */}
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
            Research Topic
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-slate-900">
            Federated Learning
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Federated Learning emerged as a special case of Distributed Machine
            Learning and is now an established paradigm for privacy-preserving
            collaborative learning.
          </p>
        </div>

        {/* Blog Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">Overview</h2>
            <p className="text-slate-700 mb-4 leading-relaxed">
              Federated Learning, emerged as a special case of Distributed
              Machine Learning, is now an established machine learning paradigm
              that allows multiple parties to collaboratively train a machine
              learning model without sharing their data directly. Instead of
              sending data to a central server, Federated Learning allows
              individual devices or local nodes to train a model on their own
              data and share the updates with a central server.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">
              Detailed Concepts
            </h2>
            <p className="text-slate-700 mb-4 leading-relaxed">
              The process works as follows: first, a central server sends a
              model to be trained to the individual nodes, which may be devices
              or local servers. Each node then trains the model on their own
              data, using the same training algorithm. The updated models are
              then sent back to the central server, which aggregates the updates
              and creates a new version of the model. This updated model is then
              sent back out to the individual nodes to repeat the process.
            </p>
            <p className="text-slate-700 mb-4 leading-relaxed">
              Federated Learning offers several advantages over traditional
              machine learning approaches. One key advantage is that it
              preserves the privacy of individual user data, as the data remains
              on their local devices and is not sent to a central server. This
              can be particularly important in settings where sensitive data is
              involved, such as healthcare or finance. Another advantage is that
              Federated Learning can reduce the amount of data that needs to be
              transmitted between devices, which can save on bandwidth and
              energy consumption.
            </p>

            <p className="text-slate-700 mb-4 leading-relaxed">
              Federated Learning is being used in a variety of applications,
              including natural language processing, image recognition, and
              predictive maintenance. It has the potential to transform the way
              we think about machine learning, making it more collaborative,
              privacy-preserving, and efficient.
            </p>
            <p className="text-slate-700 mb-4 leading-relaxed">
              Federated Learning can be decentralized to further enhance
              privacy, security, and scalability. In a decentralized Federated
              Learning system, instead of a central server, a peer-to-peer
              network is used to coordinate the training process between
              individual nodes or devices.
            </p>
            <p className="text-slate-700 mb-4 leading-relaxed">
              In a decentralized Federated Learning system, the nodes
              collaborate directly with each other to train the model, without
              relying on a central authority. The training algorithm is
              distributed across the nodes, and the updates to the model are
              propagated across the network through a consensus mechanism such
              as a blockchain.
            </p>
            <p className="text-slate-700 mb-4 leading-relaxed">
              Decentralized Federated Learning can offer several advantages over
              a centralized approach. One advantage is that it can improve the
              security and resilience of the system, as there is no single point
              of failure. Another advantage is that it can increase the privacy
              of individual user data, as there is no central entity that can
              potentially collect and misuse the data.
            </p>
            <p className="text-slate-700 mb-4 leading-relaxed">
              Decentralized Federated Learning has potential use cases in areas
              such as finance, healthcare, and other industries where data
              privacy and security are critical. However, it can also present
              technical challenges, such as how to efficiently coordinate the
              training process across a distributed network, how to handle data
              heterogeneity and data quality issues, and how to ensure fairness
              and accountability in the training process.
            </p>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-900">
              Types of Federated Learning
            </h2>
            <ul className="space-y-4">
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Horizontal Federated Learning:</strong> In horizontal
                  federated learning, different clients or devices have similar
                  feature spaces but different data instances. This type is
                  common in applications where data samples across clients are
                  drawn from the same distribution but represent different
                  individuals or entities.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Vertical Federated Learning:</strong> Vertical
                  federated learning is used when clients have different sets of
                  features, but they share common data instances. In this
                  scenario, data may be partitioned by columns (features), and
                  federated learning helps in jointly training models across
                  these different feature sets.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Federated Transfer Learning:</strong>Federated
                  transfer learning extends the concept of transfer learning to
                  a federated setting. In this type, a pre-trained model is
                  fine-tuned on client-specific data. The goal is to leverage
                  knowledge from one domain and adapt it to another while
                  preserving client data privacy.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Federated Meta-Learning:</strong> Federated
                  meta-learning involves training models to adapt quickly to new
                  tasks or clients. Each client has multiple tasks or learning
                  scenarios, and federated meta-learning aims to find a model
                  that can efficiently adapt to unseen tasks from different
                  clients.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Federated Reinforcement Learning:</strong> Federated
                  reinforcement learning extends the principles of reinforcement
                  learning to a federated setting. Clients, which could be
                  autonomous agents or devices, learn policies and share
                  information with a central server to improve collective
                  decision-making.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Federated Meta-Learning:</strong> Federated
                  meta-learning involves training models to adapt quickly to new
                  tasks or clients. Each client has multiple tasks or learning
                  scenarios, and federated meta-learning aims to find a model
                  that can efficiently adapt to unseen tasks from different
                  clients.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Secure Federated Learning:</strong>Secure federated
                  learning focuses on enhancing privacy and security further. It
                  employs advanced cryptographic techniques to protect data
                  during model updates and aggregation. Differential privacy is
                  often a fundamental component of secure federated learning.
                </span>
              </li>
              <li className="text-slate-700 flex gap-3">
                <span className="text-purple-600 font-bold">•</span>
                <span>
                  <strong>Hybrid Federated Learning:</strong>Hybrid federated
                  learning combines various federated learning techniques to
                  handle complex scenarios. It might involve horizontal,
                  vertical, and secure federated learning components to address
                  multiple aspects of a problem.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-purple-600/10 border border-purple-600/30 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4 text-purple-600">
              Learn More
            </h2>
            <p className="text-slate-700 mb-4">
              Check out our publications and projects related to Federated
              Learning in the main research section.
            </p>
            <Link
              to="/publications"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition"
            >
              View Publications
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
