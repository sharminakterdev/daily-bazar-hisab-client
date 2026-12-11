type Props = {
  title: string;
  amount: string;
  icon: string;
};

export default function SummaryCard({ title, amount, icon }: Props) {
  return (
    <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <div className="mt-3 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">{amount}</h2>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}