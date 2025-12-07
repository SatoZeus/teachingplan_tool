import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Teaching Plan Tool
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-12">
            Generate lesson plans and practice exercises with the power of AI
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <Link
              href="/lesson-plan"
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-blue-500"
            >
              <div className="text-5xl mb-4">📚</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                Lesson Plan Generator
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Create comprehensive lesson plans tailored to your subject, grade level, and topic
              </p>
            </Link>

            <Link
              href="/exercises"
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-indigo-500"
            >
              <div className="text-5xl mb-4">✍️</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                Exercise Generator
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Generate custom practice exercises and quizzes for your students
              </p>
            </Link>
          </div>

          <div className="mt-16 text-sm text-gray-500 dark:text-gray-400">
            <p>Powered by AI to help teachers save time and create better educational content</p>
          </div>
        </div>
      </main>
    </div>
  );
}
