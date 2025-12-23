import Hero from "../components/Hero.jsx";
import CampaignCard from "../components/CampaignCard.jsx";
import campaigns from "../data/campaigns.js";

function Home() {
  return (
    <>
      <Hero />
      <section className="campaigns">
        <h2>Our Campaigns</h2>
        <div className="card-container">
          {campaigns.map((item) => (
            <CampaignCard
              key={item.id}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
