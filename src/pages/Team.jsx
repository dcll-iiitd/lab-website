import { Linkedin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


export default function Team() {
  const navigate = useNavigate();
  const faculty = [
    {
      name: 'Bapi Chatterjee',
      role: 'Assistant Professor',
      link: 'https://bapi.github.io/',
      linkedin: null,
      image: '/images/team/bapichatterjee.jpg', // Add image in public/images/team/
    },
  ];

  const phdStudents = [
    {
      name: 'Surendra Bishnoi',
      slug: 'surendra-bishnoi',
      role: 'PhD Student',
      link: 'https://dcll.iiitd.edu.in/team/surendra/',
      linkedin: 'https://www.linkedin.com/in/surendra-bishnoi-a549a6247',
      image: '/images/team/surendra.jpg',
    },
    {
      name: 'Geetika',
      slug: 'geetika',
      role: 'PhD Student',
      link: 'https://dcll.iiitd.edu.in/team/geetika/',
      linkedin: 'https://www.linkedin.com/in/geetika-185b0a157',
      image: '/images/team/geetika.png',
    },
    {
      name: 'Deeksha Joshi',
      slug: 'deeksha-joshi',
      role: 'PhD Student',
      link: 'https://dcll.iiitd.edu.in/team/deeksha/',
      linkedin: 'https://www.linkedin.com/in/deeksha-joshi-6b0b32227/',
      image: '/images/team/deeksha.jpg',
    },
    {
      name: 'Saurav Awasthi',
      slug: 'saurav-awasthi',
      role: 'PhD Student',
      link: 'https://dcll.iiitd.edu.in/team/saurav/',
      linkedin: 'https://www.linkedin.com/in/saurav-awasthi/',
      image: '/images/team/saurav.jpg',
    },
    {
      name: 'Anant Jain',
      slug: 'anant-jain',
      role: 'PhD Student',
      link: 'https://dcll.iiitd.edu.in/team/anant/',
      linkedin: 'https://www.linkedin.com/in/anant-jain-bb49b9205/',
      image: '/images/team/anant.jpeg',
    },
    {
      name: 'Gauranshi Gupta',
      slug: 'gauranshi-gupta',
      role: 'PhD Student',
      link: 'https://dcll.iiitd.edu.in/team/gauranshi/',
      linkedin: 'https://www.linkedin.com/in/gauranshi-gupta-414865227/',
      image: '/images/team/gauranshi.jpeg',
    },
  ];

  const mtechStudents = [
    {
      name: 'Varun Gambhir',
      slug: 'varun-gambhir',
      role: 'M.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/varun/',
      linkedin: 'https://www.linkedin.com/in/varun-gambhir-903b741b0',
      image: '/images/team/varun.jpeg',
    },
    {
      name: 'Somshekar M.',
      slug: 'somshekar-m',
      role: 'M.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/somshekar/',
      linkedin: 'https://www.linkedin.com/in/somshekar-m',
      image: '/images/team/somshekar.jpeg',
    },
    {
      name: 'Nishit Jain',
      slug: 'nishit-jain',
      role: 'M.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/nishit/',
      linkedin: 'https://www.linkedin.com/in/nishitjain07/',
      image: '/images/team/nishit.jpg',
    },
  ];
  const postdocStudents = [
    {
      name: 'Lipsa Priyadarsinee',
      slug: 'lipsa-priyadarsinee',
      role: 'Postdoc Student',
      link: 'https://dcll.iiitd.edu.in/team/lipsa/',
      linkedin: 'https://www.linkedin.com/in/lipsa-priyadarsinee-903b741b0',
      image: '/images/team/Lipsa.jpeg',
    },

  ];
  const btechStudents = [
    {
      name: 'Ankur Bohra',
      slug: 'ankur-bohra',
      role: 'B.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/ankur/',
      linkedin: 'https://www.linkedin.com/in/varun-gambhir-903b741b0',
      image: '/images/team/',
    },
    {
      name: 'Dikshant Agarwal',
      slug: 'dikshant-agarwal',
      role: 'B.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/dikshant/',
      linkedin: 'https://www.linkedin.com/in/dikshant-agarwal-7b8a9c1a5',
      image: '/images/team/dikshant.jpeg',
    },
    {
      name: 'Samridh Gupta',
      slug: 'samridh-gupta',
      role: 'B.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/samridh/',
      linkedin: 'https://www.linkedin.com/in/samridh-gupta-7b8a9c1a5',
      image: '/images/team/samridh.jpg',
    },
    {
      name: 'Yash Bhardwaj',
      slug: 'yash-bhardwaj',
      role: 'B.Tech. Student',
      link: 'https://dcll.iiitd.edu.in/team/yash/',
      linkedin: 'https://www.linkedin.com/in/yash-bhardwaj-7b8a9c1a5',
      image: '/images/team/yash.jpg',
    },
  ];


  const alumni = [
    {
      name: 'Diptanshu Mittal',
      degree: 'B.Tech.',
      linkedin: 'https://in.linkedin.com/in/diptanshu-mittal',
    },
    {
      name: 'Anikait Sahota',
      degree: 'B.Tech.',
      linkedin: 'https://in.linkedin.com/in/anikaitsahota',
    },
    {
      name: 'Adnan Ali',
      degree: 'B.Tech.',
      linkedin: 'https://linkedin.com/in/adnan-ali-685b7a1a7',
    },
    {
      name: 'Chavisha Arora',
      degree: 'B.Tech.',
      linkedin: 'https://in.linkedin.com/in/chavisha-arora-86ba66181',
    },
    {
      name: 'Chandan Gupta',
      degree: 'B.Tech.',
      linkedin: 'https://in.linkedin.com/in/chandan-gupta-18aa5a184',
    },
    {
      name: 'Ramyanee Kashyap',
      degree: 'M.Tech.',
      linkedin: 'https://in.linkedin.com/in/ramyanee-kashyap',
    },
    {
      name: 'Abhinav Sharma',
      degree: 'B.Tech.',
      linkedin: 'https://in.linkedin.com/in/abhinav-sharma-100',
    },
    {
      name: 'Shubham Agrawal',
      degree: 'M.Tech.',
      linkedin: 'https://www.linkedin.com/in/shubhamdineshagrawal',
    },
    {
      name: 'Mehak Bansal',
      degree: 'M.Tech.',
      linkedin: 'https://in.linkedin.com/in/mehak-bansal-mb',
    },
    {
      name: 'Somya Tyagi',
      degree: 'M.Tech.',
      linkedin: 'https://www.linkedin.com/in/somya-tyagi-25b2a01a1',
    },
    {
      name: 'Gurmehak Kaur',
      degree: 'B.Tech.',
      linkedin: 'https://www.linkedin.com/in/gurmehakk/',
    },
    {
      name: 'Dhruv Mishra',
      degree: 'B.Tech.',
      linkedin: '#',
    },
    {
      name: 'Kshitij Bajaj',
      degree: 'B.Tech.',
      linkedin: 'https://www.linkedin.com/in/kshitij-bajaj-a49270221/',
    },
    {
      name: 'Utkarsh Pal',
      degree: 'B.Tech.',
      linkedin: '#',
    },
  ];

  const TeamMemberCard = ({ member }) => (
    <div
      className="group block h-full cursor-pointer"
      onClick={() => member.slug && navigate(`/team/${member.slug}`, { state: { member } })}
    >
      <div className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-purple-600/50 hover:shadow-lg transition p-6 flex flex-row items-start gap-6 h-full">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600/20 to-purple-600/10 flex items-center justify-center overflow-hidden border-2 border-purple-600/30 group-hover:border-purple-600 transition flex-shrink-0">
          {member.image ? (
            <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          ) : (
            <div className="text-4xl">👤</div>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between min-h-[6rem]">
          <div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition">{member.name}</h3>
            {member.role && <p className="text-purple-600 font-semibold text-sm mt-1">{member.role}</p>}
          </div>
          <div className="flex gap-3 pt-2">
            {member.link && member.link !== '#' && (
              <a href={member.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold text-xs uppercase tracking-widest transition" onClick={(e) => e.stopPropagation()}>
                Profile
              </a>
            )}
            {member.linkedin && member.linkedin !== '#' && (
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold text-xs uppercase tracking-widest transition" onClick={(e) => e.stopPropagation()}>
                <Linkedin size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const AlumniCard = ({ member }) => (
    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-purple-600/50 transition">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-bold text-slate-900 group-hover:text-purple-600 transition">
            {member.name}
          </h4>
          <p className="text-slate-600 text-sm mt-1">{member.degree}</p>
        </div>
        {member.linkedin !== '#' && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 transition flex-shrink-0"
            title="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <div className="pt-32 pb-12 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-600/30 rounded-full text-purple-600 text-xs font-bold mb-6 uppercase tracking-widest">
            Our People
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Meet the Team
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
            A diverse group of researchers and students working together to push the
            boundaries of distributed machine learning and systems.
          </p>
        </div>

        {/* Faculty Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-purple-600">
            Faculty
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {faculty.map((member, index) => (
              <TeamMemberCard
                key={index}
                member={member}
                isFaculty={true}
              />
            ))}
          </div>
        </div>


        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-purple-600">
            Postdoc Students
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {postdocStudents.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>
        {/* PhD Students Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-purple-600">
            PhD Students
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {phdStudents.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-purple-600">
            M. Tech. Students
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {mtechStudents.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-purple-600">
            B. Tech. Students
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {btechStudents.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>

        {/* Alumni Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-purple-600">
            Alumni
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumni.map((member, index) => (
              <AlumniCard key={index} member={member} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
