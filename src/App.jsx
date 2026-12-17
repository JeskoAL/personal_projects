import { useState, useEffect } from 'react';

export default function App() {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    useEffect(() => {
    const fetchEarthPhoto = async () => {
      try {
        const hih = import.meta.env.VITE_NASA_API_KEY;
        const domain = "api.nasa.gov";
        const response = await fetch(
          `https://${domain}/EPIC/api/natural?api_key=${hih}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const latest = data[0]; 

        const [year, month, day] = latest.date.split(" ")[0].split("-");
        const imageUrl = `https://${domain}/EPIC/archive/natural/${year}/${month}/${day}/png/${latest.image}.png?api_key=${hih}`;

        setApod({
          title: `Earth from DSCOVR (${latest.identifier})`,
          date: latest.date,
          media_type: "image",
          hdurl: imageUrl,
          url: imageUrl,
          explanation: latest.caption,
          copyright: "NASA EPIC / DSCOVR",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEarthPhoto();
  }, []);


  if (loading) {
    return (
      <div className="min-h-screen bg-slate-450 text-red flex items-center justify-center">
        <p className="text-xl animate-pulse">Scanning the cosmos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-red-400 flex items-center justify-center p-4">
        <p>Failed to load APOD: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="border-b border-slate-800 pb-4 flex justify-between items-end">
          <div>
            <p className="text-sm text-indigo-400 font-semibold tracking-wider uppercase">
              NASA Astronomy Picture of the Day
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-1">{apod.title}</h1>
          </div>
          <span className="text-slate-400 text-sm">{apod.date}</span>
        </header>

        <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
          {apod.media_type === 'image' ? (
            <img
              src={apod.hdurl || apod.url}
              alt={apod.title}
              className="w-full max-h-[600px] object-cover"
            />
          ) : (
            <iframe
              src={apod.url}
              title={apod.title}
              className="w-full aspect-video"
              allowFullScreen
            />
          )}
        </div>

        <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800/80 leading-relaxed text-slate-300">
          <p>{apod.explanation}</p>
          {apod.copyright && (
            <p className="mt-4 text-xs text-slate-500">
              Image Credit & Copyright: {apod.copyright}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
