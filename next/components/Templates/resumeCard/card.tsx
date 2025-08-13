interface CardProps {
  title: string;
  description: string;
  rating: number;
  subtitle: string;
}

const Card = ({ title, description, rating, subtitle }: CardProps) => {
  return (
    <div className="bg-customBg p-6 rounded-lg shadow-lg border border-gray-800">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h4 className="text-xl font-semibold text-white mb-2">{title}</h4>
          <p className="text-customRed text-sm font-medium">{subtitle}</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-customRed">{rating}</span>
          <span className="text-2xl font-bold text-customRed">/5</span>
        </div>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default Card;
