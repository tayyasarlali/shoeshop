import Image from "next/image";

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">About Us</h1>
      <Image
        src="/images/nice.jpg"
        alt="Shoes"
        width={800}
        height={400}
        className="mb-6 rounded-lg shadow"
      />
      <p className="text-lg">
        Our Shoes Shop provides top-quality footwear including sneakers, boots,
        sandals, and formal shoes. We ensure durability, comfort, and stylish
        designs for our customers.
      </p>
    </div>
  );
}
