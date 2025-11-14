import Image from "next/image";
import Hero from "./components/Hero";
import { fetchData } from "./query";

const data = await fetchData();

export default function Home() {
  return <Hero {...data.hero} />
}
