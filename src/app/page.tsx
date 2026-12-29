import { categories, getPublishedApps } from "@/data/index";
import { AppCollection } from "@/components/app-collection";

export default async function Home() {
  const apps = await getPublishedApps();
  return <AppCollection initialApps={apps} categories={categories} />;
}