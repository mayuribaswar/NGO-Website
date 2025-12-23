function Volunteer() {
  return (
    <section className="volunteer">
      <h2>Become a Volunteer</h2>
      <form className="volunteer-form">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="text" placeholder="Phone Number" required />
        <button>Join Now</button>
      </form>
    </section>
  );
}

export default Volunteer;
