import { atom, useAtom } from "jotai";
import { useEffect } from "react";
import Countdown from "react-countdown";

const pictures = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
];

export const pageAtom = atom(0);
export const pages = [
  {
    front: "book-cover",
    back: pictures[0],
  },
];
for (let i = 1; i < pictures.length - 1; i += 2) {
  pages.push({
    front: pictures[i % pictures.length],
    back: pictures[(i + 1) % pictures.length],
  });
}

pages.push({
  front: pictures[pictures.length - 1],
  back: "book-back",
});

export const UI = () => {
  const [page, setPage] = useAtom(pageAtom);

  // const renderer = ({ hours, minutes, seconds, completed }) => {
  //   if (completed) {
  //     // Render a completed state
  //     return (
  //       <button
  //         className={
  //           "border-transparent hover:border-white transition-all duration-300 px-4 py-3 rounded-full text-lg uppercase shrink-0 border bg-sky-500 text-black"
  //         }
  //         onClick={() =>
  //           window.open(
  //             "https://happyape.shop/products/the-magical-book",
  //             "_blank"
  //           )
  //         }
  //       >
  //         Buy Now
  //       </button>
  //     );
  //   } else {
  //     // Render a countdown
  //     return (
  //       <span className="text-white">
  //         Available in {hours}:{minutes}:{seconds}
  //       </span>
  //     );
  //   }
  // };

  useEffect(() => {
    const audio = new Audio("/audios/page-flip-01a.mp3");
    audio.play();
  }, [page]);

  return (
    <>
      <main className="pointer-events-none select-none z-10 fixed inset-0 flex justify-between flex-col">
        <a
          className="pointer-events-auto mt-10 ml-10 w-40"
          href="https://happyape.org"
          target="_blank"
        >
          <img className="w-20" src="/images/logo.png" />
        </a>
        <div className="overflow-auto flex fixed justify-start pointer-events-auto self-center gap-4 max-w-full p-10 mt-5">
          {/* <button
              className={"border-transparent hover:border-white transition-all duration-300 px-4 py-3 rounded-full text-lg uppercase shrink-0 border bg-sky-500 text-black"}
              onClick={() => window.open("https://www.happyape.org", "_blank")}
            >
              Free E-book
            </button>
          <button
            className={
              "border-transparent hover:border-white transition-all duration-300 px-4 py-3 rounded-full text-lg uppercase shrink-0 border bg-sky-500 text-black"
            }
            onClick={() => window.open("https://happyape.shop", "_blank")}
          >
            Order Now
          </button> */}
          <button
            className={
              "border-transparent hover:border-white transition-all duration-300 px-4 py-3 rounded-full text-lg uppercase shrink-0 border bg-sky-500 text-black"
            }
            onClick={() =>
              window.open("https://www.amazon.com/dp/B0G652J5FM", "_blank")
            }
          >
            Buy on Amazon
          </button>
          {/* <Countdown
            date={Date.UTC(2025, 5, 16, 9)}
            className="text-white"
            renderer={renderer}
          ></Countdown> */}
        </div>
        <div className="w-full overflow-auto pointer-events-auto flex flex-row justify-center">
          <div>
            {/* <p className="w-full text-center text-white">
              This is a sample preview only, not the full 28 page book*
            </p> */}
            <div className="overflow-auto flex items-center gap-4 max-w-full p-10">
              {[...pages].map((_, index) => (
                <button
                  key={index}
                  className={`border-transparent hover:border-white transition-all duration-300 px-2 py-1 rounded-full text-lg uppercase shrink-0 border ${
                    index === page
                      ? "bg-white/90 text-black"
                      : "bg-black/30 text-white"
                  }`}
                  onClick={() => setPage(index)}
                >
                  {index === 0 ? "Cover" : `Page ${index}`}
                </button>
              ))}
              <button
                className={`border-transparent hover:border-white transition-all duration-300 px-2 py-1 rounded-full text-lg uppercase shrink-0 border ${
                  page === pages.length
                    ? "bg-white/90 text-black"
                    : "bg-black/30 text-white"
                }`}
                onClick={() => setPage(pages.length)}
              >
                Back Cover
              </button>
            </div>
          </div>
        </div>
      </main>
      <div className="fixed inset-0 flex items-center -rotate-2 select-none">
        <div className="relative">
          <div className="bg-white/0  animate-horizontal-scroll flex items-center gap-8 w-max px-8">
            <h1 className="shrink-0 text-white text-10xl font-black ">Happy</h1>
            <h2 className="shrink-0 text-white text-8xl italic font-light">
              Ape
            </h2>
            <h2 className="shrink-0 text-white text-10xl font-bold">Brand</h2>
            <h2 className="shrink-0 text-transparent text-8xl font-bold italic outline-text">
              New
            </h2>
            <h2 className="shrink-0 text-white text-12xl font-bold italic">
              Book
            </h2>
            <h2 className="shrink-0 text-white text-12xl font-bold italic">
              Buy
            </h2>
            <h2 className="shrink-0 text-white text-12xl font-bold italic">
              Now
            </h2>
          </div>
          {/* <div className="absolute top-0 left-0 bg-white/0 animate-horizontal-scroll-2 flex items-center gap-8 px-8 w-max">
            <h2 className="shrink-0 text-white text-5xl font-extralight italic">
              Free e-book Limited Time Offer
            </h2>
          </div> */}
        </div>
      </div>
      <div className="absolute bottom-0 right-0">
        <a
          className="pointer-events-auto mt-10 ml-10 w-40"
          href="https://happyape.org"
          target="_blank"
        >
          <img className="w-20" src="/images/mba_dark.avif" />
        </a>
      </div>
    </>
  );
};
