import ThemToggle from "@/components/shared/them-toggle";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="p-5">
      <div className="w-100% flex justify-end ">
        <ThemToggle />
      </div>
      <h1 className="font-barlow">Welcome to the site </h1>
      <Button variant={"destructive"}>Click</Button>
    </div>
  );
}
