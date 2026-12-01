'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

// One photo that tilts in 3D as a finger or mouse moves over it.
// When nobody is touching it, it sways gently like a shirt on a hanger.
function TiltSlide({ src, alt, priority }) {
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${x * 22}deg`);
    el.style.setProperty('--rx', `${-y * 16}deg`);
    el.dataset.active = '1';
  };

  const reset = () => {
    const el = ref.current;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
    delete el.dataset.active;
  };

  return (
    <div className="slide" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onPointerUp={reset}>
      <div className="tilt" ref={ref}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 900px) 520px, 100vw"
          priority={priority}
          draggable={false}
        />
      </div>
    </div>
  );
}

export default function ShirtGallery({ images, name }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = track.current;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const goTo = (i) => {
    const el = track.current;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="gallery">
      <div className="gallery-track" ref={track} onScroll={onScroll}>
        {images.map((src, i) => (
          <TiltSlide
            key={src}
            src={src}
            alt={`${name} – photo ${i + 1} of ${images.length}`}
            priority={i === 0}
          />
        ))}
      </div>

      {images.length > 1 && (
        <div className="gallery-dots" role="tablist" aria-label="Photos">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1}`}
              className={`dot ${i === index ? 'is-active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
