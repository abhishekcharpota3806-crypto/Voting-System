export default function SmartElectionVotingSystem() {
  const candidates = [
    {
      id: 1,
      name: "Rahul Sharma",
      party: "Youth Development Party",
      symbol: "🗳️",
    },
    {
      id: 2,
      name: "Anita Verma",
      party: "Student Progress Party",
      symbol: "⭐",
    },
    {
      id: 3,
      name: "Arjun Singh",
      party: "Innovation Party",
      symbol: "🚀",
    },
  ];

  const handleVote = (candidate) => {
    alert(`Vote submitted successfully for ${candidate.name}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-blue-700 text-white rounded-3xl p-8 shadow-xl mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Smart Election Voting System
          </h1>
          <p className="text-lg opacity-90">
            Secure Digital Voting Platform for Schools and Colleges
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-3">Admin Module</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Manage Elections</li>
              <li>• Add Candidates</li>
              <li>• Register Voters</li>
              <li>• Publish Results</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-3">Voter Module</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Secure Login</li>
              <li>• OTP Verification</li>
              <li>• Cast Vote</li>
              <li>• One Vote Only</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-3">Security</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• Password Encryption</li>
              <li>• Secure Database</li>
              <li>• Session Protection</li>
              <li>• Real-time Counting</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Candidate Voting Panel
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition"
              >
                <div className="text-6xl text-center mb-4">
                  {candidate.symbol}
                </div>

                <h3 className="text-2xl font-bold text-center mb-2">
                  {candidate.name}
                </h3>

                <p className="text-center text-gray-600 mb-6">
                  {candidate.party}
                </p>

                <button
                  onClick={() => handleVote(candidate)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-lg font-semibold transition"
                >
                  Vote Now
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-4">Project Information</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• React JS</li>
                <li>• Tailwind CSS</li>
                <li>• JavaScript</li>
                <li>• MySQL Database</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Future Enhancements</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Blockchain Integration</li>
                <li>• Biometric Verification</li>
                <li>• AI Fraud Detection</li>
                <li>• Mobile Application</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-gray-600">
          <p>© 2026 Smart Election Voting System Project</p>
        </div>
      </div>
    </div>
  );
}
