import CityOnlinePage, { getCityOnlineMetadata } from "@/app/components/landing/CityOnlinePage";

export const metadata = getCityOnlineMetadata("cali");

export default function Page() {
  return <CityOnlinePage cityKey="cali" />;
}
