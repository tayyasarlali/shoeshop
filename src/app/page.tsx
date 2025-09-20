import Image from "next/image";

const products = [
  { id: 1, name: "Sneakers", img: "/images/white.jpg", price: "$50" },
  { id: 2, name: "cot.shoes", img: "/images/idea.jpg", price: "$80" },
  { id: 3, name: "Sandals", img: "/images/shoess.jpg", price: "$30" },
  { id: 4, name: "Formal Shoes", img: "/images/wao.jpg", price: "$100" },
];

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Welcome to Our Shoes Shop</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.map((item) => (
          <div key={item.id} className="p-4 text-center rounded-lg border shadow">
            <Image
              src={item.img}
              alt={item.name}
              width={300}
              height={200}
              className="mb-4 mx-auto rounded-lg"
            />
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-700">{item.price}</p>
            <button className="mt-2 px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
