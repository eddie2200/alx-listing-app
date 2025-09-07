import Card from "@/components/common/Card";
import Button from "@/components/common/Button";

export default function Home() {
  return (
    <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <Card
        title="Cozy Apartment"
        description="A lovely apartment in the city center."
        imageUrl="/assets/images/house1.jpg"
      />
      <Card
        title="Modern House"
        description="Spacious house with garden."
        imageUrl="/assets/images/house2.jpg"
      />
      <Button label="Book Now" variant="primary" onClick={() => alert("Booked!")} />
    </main>
  );
}
