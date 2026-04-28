import { notFound } from "next/navigation";
import { getPhotoById, getAllPhotos } from "@/lib/data/photos";
import { Lightbox } from "./lightbox";

export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) notFound();

  const allPhotos = await getAllPhotos();
  const photoIds = allPhotos.map((p) => p.id);

  return <Lightbox photo={photo} allPhotoIds={photoIds} />;
}
