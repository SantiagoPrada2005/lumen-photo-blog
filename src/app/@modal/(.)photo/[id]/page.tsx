import { notFound } from "next/navigation";
import { getPhotoById } from "@/lib/data/photos";
import { Lightbox } from "./lightbox";

export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) notFound();

  return <Lightbox photo={photo} />;
}
