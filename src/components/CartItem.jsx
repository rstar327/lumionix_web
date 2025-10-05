import Image from "next/image";

export default function CartItem({ item }) {
  const getBundleType = (item) => {
    return item.variant_title || "";
  };
  return (
    <div className="flex  items-center p-4 rounded-lg w-full">
      <div className="relative flex items-center">
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white text-xs font-medium z-10">
          {item.quantity}
        </div>
        <div className="relative h-16 w-16 overflow-hidden rounded-md bg-white">
          <Image
            src={`/assets/products/komet/cart/Cart_Bundle-${getBundleType(item)}.webp`}
            alt={`KOMET ${getBundleType(item)}`}
            fill
            className="object-contain p-1"
            unoptimized
          />
        </div>
      </div>

      <div className="flex-1 ml-4 h-full">
        <h3 className="font-medium text-white">KOMET {getBundleType(item)}</h3>
        {<p className="text-sm text-gray-500">Option:</p>}
      </div>

      <div className="flex h-full ">
        ${" " + item.unit_price * item.quantity}
      </div>
    </div>
  );
}
