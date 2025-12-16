interface EmptyStateProps {
  title: string;
  description?: string;
}

const EmptyState = ({ title, description }: EmptyStateProps) => {
  return (
    <div className="text-center py-10 text-gray-500">
      <p className="font-semibold">{title}</p>
      {description && <p className="text-sm mt-1">{description}</p>}
    </div>
  );
};

export default EmptyState;
