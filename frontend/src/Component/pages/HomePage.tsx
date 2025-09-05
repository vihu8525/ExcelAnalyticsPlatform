
const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex justify-centercd.. items-center">
      <section className="flex flex-col justify-center items-center text-center px-4 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Excel Analytics Platform</h1>
        <p className="text-lg md:text-xl mb-6 max-w-xl">
          Upload, analyze, and visualize Excel files with beautiful 2D/3D charts and AI-powered insights.
        </p>
        <a
          href="/register"
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
        >
          Get Started
        </a>
      </section>
    </div>
  );
};

export default Home;
