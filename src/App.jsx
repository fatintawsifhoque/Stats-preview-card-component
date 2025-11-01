import "./App.css";

function App() {
  return (
    <>
      <section className="h-screen w-screen bg-[#0A0C1B] flex items-center justify-center">
        <div className="h-[780px] w-[330px] md:h-[445px] md:w-[1105px] my-[85px] md:my-none flex flex-col-reverse md:flex-row">
          <div className="w-full h-[542px] md:h-full md:max-w-[565px] bg-[#1C1938] rounded-b-xl md:rounded-b-none md:rounded-l-xl box-border p-8 md:p-[72px]">
            <h1 className="text-white text-3xl font-bold md:text-4xl mb-4 md:mb-7 text-center md:text-left">
              Get <span className="text-[#AA5CDC]">insights</span> that help
              your business grow.
            </h1>
            <p className="text-gray-300 md:text-lg text-center md:text-left mb-8 md:mb-[72px]">
              Discover the benefits of data analytics and make better decisions
              regarding revenue, customer experience, and overall efficiency.
            </p>
            <div className="w-full flex flex-col md:flex-row justify-between">
              <div className="text-center mb-5 md:mb-0">
                <p className="font-bold text-2xl text-white">10k+</p>
                <p className="text-gray-300">companies</p>
              </div>
              <div className="text-center mb-5 md:mb-0">
                <p className="font-bold text-2xl text-white">314</p>
                <p className="text-gray-300">templates</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-2xl text-white">12m+</p>
                <p className="text-gray-300">queries</p>
              </div>
            </div>
          </div>
          <div className="w-full h-[238px] md:max-w-[540px] md:h-full overflow-hidden rounded-t-xl md:rounded-t-none md:rounded-r-xl relative">
            <img
              src="image-header-mobile.jpg"
              alt="image-header-mobile"
              className="md:hidden object-cover"
            />
            <img
              src="image-header-desktop.jpg"
              alt="image-header-desktop"
              className="hidden md:block object-cover"
            />
            <div className="h-full w-full bg-[#63357E] absolute top-0 opacity-70"></div>
          </div>
        </div>
      </section>

      {/* Signature Section - visible on both mobile and desktop */}
      <footer className="fixed bottom-4 left-1/2 transform -translate-x-1/2 text-center z-10">
        <p className="text-green-400 font-semibold text-lg md:text-xl">
          Coded by{" "}
          <a
            href="https://github.com/fatintawsifhoque"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-green-300 transition-colors underline"
          >
            Fatin Tawsif Hoque
          </a>
        </p>
      </footer>
    </>
  );
}

export default App;