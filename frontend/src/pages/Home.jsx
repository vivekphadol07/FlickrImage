import { useEffect, useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import { savePhotos, getPhotos } from "../utils/indexedDB";

const getImageUrl = (photo) =>
  `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_b.jpg`;

const Home = () => {
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const load = async () => {
    if (!navigator.onLine) {
      const cached = await getPhotos();
      if (cached) setPhotos(cached.photos.photo);
      return;
    }

    const res = await fetch("http://localhost:5000/api/photos");
    const data = await res.json();

    setPhotos(data.photos.photo);
    savePhotos(data);
  };

  useEffect(() => {
    load();
  }, []);

    const [pulling, setPulling] = useState(false);
  const startYRef = useRef(0);

  const onTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
  };

  const onTouchMove = (e) => {
    const diff = e.touches[0].clientY - startYRef.current;
    if (diff > 80 && !pulling) {
      setPulling(true);
    }
  };

  const onTouchEnd = async () => {
    if (pulling) {
      await load(); 
      setTimeout(() => setPulling(false), 300);
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <div>
        <Sidebar />
      </div>

      <main
        className="flex-1 pt-16 sm:pt-6 px-3 sm:px-6 py-4"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {pulling && (
          <div className="text-center text-sm text-gray-500 mb-2">
            Refreshing...
          </div>
        )}

        <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-3 sm:gap-5">
          {photos.map((photo) => (
           <div
              key={photo.id}
              className="mb-3 break-inside-avoid cursor-pointer"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img
                src={`https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_m.jpg`}
                alt={photo.title}
                className="
                  w-full 
                  rounded-2xl 
                  object-cover
                  shadow-sm
                "
              />
            </div>
          ))}
        </div>
      </main>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md px-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-12 right-0 text-white text-3xl font-bold"
              onClick={() => setSelectedPhoto(null)}
            >
              ✕
            </button>

            <img
              src={getImageUrl(selectedPhoto)}
              alt={selectedPhoto.title}
              className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
