function Loading() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl overflow-hidden animate-pulse"
          >

            <div className="h-[400px] bg-zinc-800"></div>

            <div className="p-5">

              <div className="h-6 bg-zinc-800 rounded mb-4"></div>

              <div className="flex justify-between">

                <div className="h-4 w-20 bg-zinc-800 rounded"></div>

                <div className="h-4 w-24 bg-zinc-800 rounded"></div>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Loading;