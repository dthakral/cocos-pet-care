import Link from 'next/link';

const Header = () => {
  const categories = [
    'Business Operations',
    'Cloud Computing',
    'Cybersecurity',
    'Data Science',
    'Development',
    'IT Operations',
    'Language Learning',
    'Leadership & Management',
    'Marketing',
    'Generative AI',
    'Personal Development',
    'Productivity',
    'Project & Product Management',
    'UX, Web & Mobile Design',
    'Communication'
  ];

  return (
    <header className="border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary">
              Cursor
            </Link>
            <div className="ml-4">
              <input
                type="text"
                placeholder="Search for anything"
                className="w-96 px-4 py-2 border rounded-md"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/teach" className="hover:text-primary">
              Teach
            </Link>
            <Link href="/my-learning" className="hover:text-primary">
              My learning
            </Link>
          </div>
        </div>
        <nav className="flex items-center space-x-6 py-2 text-sm overflow-x-auto">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/category/${category.toLowerCase().replace(/\s+/g, '-')}`}
              className="whitespace-nowrap hover:text-primary"
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header; 