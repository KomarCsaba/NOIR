import { useState, useRef } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { photos, photoGroups } from '../../content/photos';
import { words as w, type Lang } from '../../i18n/text';
interface GalleryPhoto {
  thumbnail: string;
  full: string;
  width: number;
  height: number;
}
export default function Gallery({ lang, images }: { lang: Lang; images: GalleryPhoto[] }) {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(-1),
    [index, setIndex] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const list = photos.filter((p) => group === -1 || p.category === group),
    active = list[index] || list[0];
  const move = (direction: number) =>
    setIndex((i) => (i + list.length + direction) % list.length);
  return (
    <>
      <div className="pills">
        {[w('Mind', 'All'), ...photoGroups].map((g, i) => (
          <button
            key={i}
            aria-pressed={group === i - 1}
            onClick={() => {
              setGroup(i - 1);
              setIndex(0);
            }}
          >
            {g[lang]}
          </button>
        ))}
      </div>
      <div className="masonry">
        {list.map((p, i) => (
          <button
            key={p.id}
            onClick={() => {
              setIndex(i);
              setOpen(true);
              dialog.current?.showModal();
            }}
          >
            <img
              src={images[p.id - 1].thumbnail}
              width={images[p.id - 1].width}
              height={images[p.id - 1].height}
              alt={p.alt[lang]}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={w('Képgaléria', 'Image gallery')[lang]}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1);
          if (e.key === 'ArrowLeft') move(-1);
        }}
      >
        <div className="lightbox">
          <button
            autoFocus
            onClick={() => dialog.current?.close()}
            aria-label={w('Bezárás', 'Close')[lang]}
          >
            <X />
          </button>
          <img
            src={open ? images[active.id - 1].full : undefined}
            alt={active.alt[lang]}
            onTouchStart={(e) => {
              start.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const delta = e.changedTouches[0].clientX - start.current;
              if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1);
            }}
          />
          <div className="controls">
            <button aria-label={w('Előző', 'Previous')[lang]} onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {active.alt[lang]} · {index + 1} / {list.length}
            </span>
            <button aria-label={w('Következő', 'Next')[lang]} onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
