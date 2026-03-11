import PackageCard from "../components/PackageCard";

function Packages() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Coaching Packages</h1>
      <PackageCard name="Starter Package" price="500" />
      <PackageCard name="Growth Package" price="1200" />
      <PackageCard name="Premium Package" price="2500" />
    </div>
  );
}

export default Packages;