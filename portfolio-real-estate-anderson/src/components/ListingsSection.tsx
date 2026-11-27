import React from 'react';

export const ListingsSection: React.FC = () => {
  return (
    <section className="prj prj-d" id="work">
      <div className="prj-stage">
        <div className="prj-center">
          <video
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=80&auto=format&fit=crop"
            preload="metadata"
            src="https://videos.pexels.com/video-files/7578541/7578541-uhd_2560_1440_30fps.mp4"
          />
        </div>
        <div className="prj-cards">
          {[
            {
              title: "Villa Serena",
              place: "Malibu, CA",
              side: "left",
              x: 70,
              n: 0,
              img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "Azure Pool House",
              place: "Miami, FL",
              side: "right",
              x: 1102,
              n: 1,
              img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "The Glass Residence",
              place: "Austin, TX",
              side: "left",
              x: 70,
              n: 2,
              img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "Sunset Ridge",
              place: "San Diego, CA",
              side: "right",
              x: 1102,
              n: 3,
              img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "Oakwood Estate",
              place: "Denver, CO",
              side: "left",
              x: 70,
              n: 4,
              img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "Harbor Penthouse",
              place: "Seattle, WA",
              side: "right",
              x: 1102,
              n: 5,
              img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "Palm Court Villa",
              place: "Scottsdale, AZ",
              side: "left",
              x: 70,
              n: 6,
              img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=80&auto=format&fit=crop"
            },
            {
              title: "Lakeside Modern",
              place: "Lake Tahoe, NV",
              side: "right",
              x: 1102,
              n: 7,
              img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=80&auto=format&fit=crop"
            }
          ].map((item) => (
            <a
              key={item.title}
              aria-label={`${item.title}, ${item.place}`}
              className="prj-card"
              data-prj-card="true"
              data-side={item.side}
              href="#contact"
              style={{
                "--w": "262",
                "--h": "405",
                "--x": String(item.x),
                "--n": String(item.n),
                transform: `translate3d(0px, calc(${item.n * 160 - 280}px - (var(--sp, 0) * 850px)), 0px)`
              } as React.CSSProperties}
            >
              <span className="prj-card-in">
                <img alt="" loading="lazy" src={item.img} />
                <span aria-hidden="true" className="prj-cross prj-cross-x"></span>
                <span aria-hidden="true" className="prj-cross prj-cross-y"></span>
                <span aria-hidden="true" className="prj-view">View</span>
                <span aria-hidden="true" className="prj-label">
                  <span className="prj-label-title">{item.title}</span>
                  <span className="prj-label-place">{item.place}</span>
                </span>
              </span>
            </a>
          ))}
        </div>
        <h2 aria-label="Properties that create better tomorrows." className="prj-statement">
          <span aria-hidden="true" className="prj-line"><span style={{ "--i": "0" } as any}>Properties</span></span>
          <span aria-hidden="true" className="prj-line"><span style={{ "--i": "1" } as any}>that create</span></span>
          <span aria-hidden="true" className="prj-line"><span style={{ "--i": "2" } as any}>better</span></span>
          <span aria-hidden="true" className="prj-line"><span style={{ "--i": "3" } as any}>tomorrows.</span></span>
        </h2>
      </div>
    </section>
  );
};

export default ListingsSection;
