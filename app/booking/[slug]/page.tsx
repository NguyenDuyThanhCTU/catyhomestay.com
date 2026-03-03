import RoomHero from "@components/client/room-detail/RoomHero";
import RoomContent from "@components/client/room-detail/RoomContent";
import RoomAmenities from "@components/client/room-detail/RoomAmenities";
import RoomExtra from "@components/client/room-detail/RoomExtra";
import { ProductProps } from "@assets/props/PropsProduct";
import { find } from "@config/lib/api";

export default async function RoomDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [Config, Products] = await Promise.all([
    find("Config"),
    find("Products"),
  ]);

  const Data: any = Products.find(
    (item) => item.url.split("?poid")[0] === params.slug,
  );

  return (
    <main className="bg-white min-h-screen pt-[132px]">
      <RoomHero Data={Data} image={Data?.image} />
      <RoomContent Data={Data} Config={Config} />
      <RoomAmenities />
      <RoomExtra Data={Data} Products={Products} />
    </main>
  );
}
