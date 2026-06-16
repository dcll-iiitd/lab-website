// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import Research from './pages/Research';
// import Projects from './pages/Projects';
// import Publications from './pages/Publications';
// import Team from './pages/Team';
// // import './index.css';

// function App() {
//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen">
//         <Navbar />
//         <main className="flex-1 pt-20">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/research" element={<Research />} />
//             <Route path="/projects" element={<Projects />} />
//             <Route path="/publications" element={<Publications />} />
//             <Route path="/team" element={<Team />} />

//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;







import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Research from './pages/Research';
import Projects from './pages/Projects';
import Publications from './pages/Publications';
import Team from './pages/Team';
import FederatedLearning from './pages/researchtopics/FederatedLearning';
import DistributedMachineLearning from './pages/researchtopics/DistributedMachineLearning';
import LearnedDataStructures from './pages/researchtopics/LearnedDataStructures';
import ConcurrentDataStructures from './pages/researchtopics/ConcurrentDataStructures';
import TeamMemberDetail from './pages/teamdetail/TeamMemberDetail';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/research" element={<Research />} />
            <Route path="/researchtopics/federated-learning" element={<FederatedLearning />} />
            <Route path="/researchtopics/distributed-machine-learning" element={<DistributedMachineLearning />} />
            <Route path="/researchtopics/learned-data-structures" element={<LearnedDataStructures />} />
            <Route path="/researchtopics/concurrent-data-structures" element={<ConcurrentDataStructures />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/team" element={<Team />} />
            <Route path="/team/:slug" element={<TeamMemberDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
