const galleryImages = [
  "/photo1.png",
  "/photo2.png",
  "/photo3.png",
  "/photo4.png",
  "/photo5.png",
  "/photo6.png",
  "/photo7.png",
  "/photo8.png",
  "/photo9.png",
  "/photo10.png",
  "/photo11.png",
  "/photo12.png",
];

export default function PhotoGallery() {
  return (
    <section className="section section--white gallery-content" aria-label="Event photo gallery">
      <div className="container gallery-grid">
        {galleryImages.map((src, index) => (
          <div className="gallery-item" data-reveal key={src}>
            <img
              src={src}
              alt={`Event gallery image ${index + 1}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
