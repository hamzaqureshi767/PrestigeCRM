const Skeleton = ({
  className = '',
  width,
  height,
  circle = false,
  count = 1,
}) => {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <>
      {items.map((index) => (
        <div
          key={index}
          className={`
            animate-shimmer bg-slate-200
            ${circle ? 'rounded-full' : 'rounded-md'}
            ${className}
          `}
          style={{
            width: width || '100%',
            height: height || '1rem',
          }}
        />
      ))}
    </>
  );
};

export const SkeletonCard = () => (
  <div className="bg-white rounded-lg shadow-card border border-border p-6">
    <Skeleton width="60%" height="1.5rem" className="mb-4" />
    <Skeleton width="100%" height="1rem" className="mb-2" />
    <Skeleton width="80%" height="1rem" />
  </div>
);

export const SkeletonStat = () => (
  <div className="bg-white rounded-lg shadow-card border border-border p-6">
    <div className="flex items-center justify-between mb-4">
      <Skeleton width="40%" height="0.875rem" />
      <Skeleton width="2.5rem" height="2.5rem" circle />
    </div>
    <Skeleton width="60%" height="2rem" className="mb-2" />
    <Skeleton width="30%" height="0.875rem" />
  </div>
);

export default Skeleton;
