import Link from 'next/link'

export default function Blog() {
  const posts = [
    {
      title: 'Getting Started with Next.js and TailwindCSS',
      description: 'Learn how to build modern web applications with Next.js and style them beautifully with TailwindCSS.',
      date: '2024-01-15'
    },
    {
      title: 'Building RESTful APIs with Node.js and Express',
      description: 'A comprehensive guide to creating robust backend APIs using Node.js and Express framework.',
      date: '2024-01-10'
    },
        {
      title: 'Database Design Best Practices',
      description: 'Essential tips for designing efficient and scalable databases for your web applications.',
      date: '2024-01-05'
    }
  ]

  return (
    <section id="blog" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-2 px-4 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <h2 className="text-[1.5rem] tablet:text-3xl font-bold text-[#fafaff] mb-2">Latest Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow dark:bg-gray-800">
              <h3 className="text-xl font-semibold text-gray-900 mb-3 dark:text-white">{post.title}</h3>
              <p className="text-gray-700 mb-4 dark:text-gray-300">{post.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">{post.date}</span>
                <Link
                  href="#"
                  className="text-[#007dff] hover:text-[#0056b3] font-medium transition-colors"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}