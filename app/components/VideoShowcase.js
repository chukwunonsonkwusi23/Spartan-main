import { serviceItems } from "../services/data";

const videoServices = serviceItems.filter((service) => service.video);

export default function VideoShowcase() {
  return (
    <section className="video-showcase" aria-labelledby="video-showcase-title">
      <div className="section-heading video-showcase-heading">
        <div>
          <span className="eyebrow">On the ground</span>
          <h2 id="video-showcase-title">Our services in action.</h2>
          <p>
            Watch highlights from our secure mobility, transport, event, and executive services.
          </p>
        </div>
      </div>
      <div className="video-showcase-grid">
        {videoServices.map((service) => {
          const title = service.title.replace(/-/g, " ");

          return (
            <article className="video-showcase-card" key={service.slug}>
              <video
                controls
                playsInline
                preload="none"
                poster={service.image}
                aria-label={`${title} video`}
              >
                <source src={service.video} type="video/mp4" />
                Your browser does not support this video format.
              </video>
              <h3>{title}</h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}
