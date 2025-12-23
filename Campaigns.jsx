import CampaignCard from "../components/CampaignCard";
import campaigns from "../data/campaigns";

function Campaigns() {
  return (
    <section className="campaigns">
      <h2>Our Campaigns</h2>
      <div className="card-container">
        {campaigns.map(c => (
          <CampaignCard
            key={c.id}
            title={c.title}
            description={c.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Campaigns;
