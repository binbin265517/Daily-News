export default function Card({title, description}: {title: string, description: string}) {
  return (
    <div className='bg-white p-6 rounded-lg shadow-md'>
      <h3 className='text-2xl font-bold mb-4'>{title}</h3>
      <p className='text-lg text-gray-700'>{description}</p>
    </div>
  );
}