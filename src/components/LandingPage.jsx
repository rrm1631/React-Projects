const LandingPage = ({ username }) => {
  return (
    <section className="min-h-screen flex items-center justify-center text-white backdrop-blur-xl border border-white/30">
      <div className="max-w-2xl text-center px-6 fade-in">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-semibold mb-4">
          Welcome {username ? `, ${username}` : ""}
        </h1>

        {/* Description */}
        <p className="text-base md:text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
          nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam.
        </p>
      </div>
    </section>
  );
};

export default LandingPage;
