import { getServices } from "@/lib/content";
import NavbarClient from "./NavbarClient";

export default async function Navbar({
  activePage = "home",
}: {
  activePage?: string;
}) {
  const services = await getServices();

  return (
    <NavbarClient 
      activePage={activePage} 
      initialServices={Array.isArray(services) ? services : []} 
    />
  );
}

