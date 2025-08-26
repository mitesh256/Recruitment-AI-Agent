type CandidateCardProps = {
  name: string;
  role: string;
  score: number;
};

export default function CandidateCard({ name, role, score }: CandidateCardProps) {
  return (
    <div className="p-4 bg-white shadow rounded-lg hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{name}</h2>
      <p className="text-gray-600">{role}</p>
      <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
        Score: {score}
      </span>
    </div>
  );
}
