import Header from './components/Header';
import CourseCard from './components/CourseCard';

interface Course {
  title: string;
  instructor: string;
  rating: number;
  students: number;
  price: number;
  image: string;
}

export default function Home() {
  const recommendedCourses: Course[] = [
    {
      title: 'The Complete Python Bootcamp',
      instructor: 'John Smith',
      rating: 4.8,
      students: 355890,
      price: 89.99,
      image: '/images/python-course.jpg'
    },
    {
      title: 'Web Development Bootcamp',
      instructor: 'Jane Doe',
      rating: 4.7,
      students: 245670,
      price: 94.99,
      image: '/images/web-dev.jpg'
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      instructor: 'Mike Johnson',
      rating: 4.9,
      students: 178450,
      price: 99.99,
      image: '/images/aws-course.jpg'
    }
  ];

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-6">
              Learn without limits
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Start, switch, or advance your career with thousands of courses from expert instructors.
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors">
              Explore courses
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-8">Recommended for you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendedCourses.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>
      </div>
    </main>
  );
} 