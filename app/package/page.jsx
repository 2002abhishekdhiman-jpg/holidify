import CardContainer from "../components/CardContainer";

export default function HeroBanner() {
  return (
    <>
    {/* <LoginModal */}
      <section className="relative h-[500px] w-full overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1920"
          alt="Holiday Tour"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
            <div className="max-w-4xl">
              <h1 className="text-5xl font-bold text-white md:text-6xl">
                Holiday Tour Packages
              </h1>

              <p className="mt-4 text-xl text-white md:text-2xl">
                Get the Best Travel & Tour Package Deals via 3,000+ Trusted
                Agents
              </p>

              {/* Search Box */}
              <div className="mt-8">
                <div className="flex h-18 items-center rounded-md bg-white px-5 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="h-7 w-7 text-red-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.5 5.5a7.5 7.5 0 0011.15 11.15z"
                    />
                  </svg>

                  <input
                    type="text"
                    placeholder="Search 'Packages in Manali'"
                    className="ml-4 h-full w-full border-none text-xl text-gray-700 outline-none placeholder:text-gray-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CardContainer/>
    </>
  );
}