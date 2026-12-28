import Header from "./components/Header";
import Footer from "./components/Footer";
import MovieCard from "./components/MovieCard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      <main className="p-8">

        <h2 className="text-3xl font-bold text-center mb-8">
          Available Movies
        </h2>

        <div className="flex flex-wrap justify-center gap-6">

          <MovieCard
            title="Spirited Away"
            price={12}
          />

          <MovieCard
            title="Madagascar"
            price={10}
          />

          <MovieCard
            title="Demon Slayer: Mugen Train"
            price={8}
          />

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default App;