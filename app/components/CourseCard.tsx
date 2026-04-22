import Image from 'next/image';

interface CourseCardProps {
  title: string;
  instructor: string;
  rating: number;
  students: number;
  price: number;
  image: string;
}

const CourseCard = ({ title, instructor, rating, students, price, image }: CourseCardProps) => {
  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-video">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-2">{instructor}</p>
        <div className="flex items-center mb-2">
          <span className="text-yellow-400">★</span>
          <span className="ml-1 font-semibold">{rating}</span>
          <span className="ml-1 text-gray-600">({students.toLocaleString()} students)</span>
        </div>
        <p className="font-bold">${price}</p>
      </div>
    </div>
  );
};

export default CourseCard; 