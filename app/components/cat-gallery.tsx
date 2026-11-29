"use client";

import { useState } from "react";
import { sitePath } from "../../lib/site-paths";

export default function CatGallery({ name, photos }: { name: string; photos: string[] }) {
  const [index, setIndex] = useState(0);
  const move = (value: number) => setIndex((index + value + photos.length) % photos.length);
  return <div className="cat-profile-gallery"><div className="profile-gallery-stage">{photos.length > 1 ? <button className="gallery-control prev" aria-label="Poprzednie zdjęcie" onClick={() => move(-1)}>←</button> : <span className="profile-gallery-spacer" aria-hidden="true"/>}<img className="cat-profile-image" src={sitePath(photos[index])} alt={`Portret kota o imieniu ${name}, zdjęcie ${index + 1}`} />{photos.length > 1 ? <button className="gallery-control next" aria-label="Następne zdjęcie" onClick={() => move(1)}>→</button> : <span className="profile-gallery-spacer" aria-hidden="true"/>}</div>{photos.length > 1 && <><div className="gallery-dots" aria-label="Wybierz zdjęcie">{photos.map((_, i) => <button className={i === index ? "gallery-dot active" : "gallery-dot"} aria-label={`Pokaż zdjęcie ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} key={i}/>)}</div><span className="gallery-count">{index + 1} / {photos.length}</span></>}</div>;
}
