import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main className="relative w-full h-full mx-auto flex flex-col gap-16">
        <div className="w-full mx-auto text-center mt-30 flex flex-col gap-4">
          <div className="flex justify-center items-center">
            <h1 className="text-5xl font-bold text-shadow-2xl">FundFlow</h1>
            <Image width={60} height={60} src="/fundFlowCrop.gif" className=" pb-6 pl-3" alt="fundFlowGif" />
          </div>
          <p>A crowd funding platform for creators. Get funded by your fans and followers now!</p>
          <div className="btns flex gap-4 w-full justify-center mt-2">
            {/* <button>Start Here.</button> */}
            <Button size={"lg"}>Get Started  <ArrowUpRight className="h-4 w-4" /></Button>
            <Button variant={"outline"} size={"lg"}>Read more  <ArrowUpRight className="h-4 w-4" /></Button>
          </div>
        </div>

        <hr />

        <div className="w-full mx-auto  flex justify-between  gap-4 items-center">
          <div className="flex text-center items-center flex-col">
            <Image width={150} height={150} src="/man.gif" className=" pb-6 pl-3" alt="mangif" />
            <p className="font-bold pb-2">Fans want to help</p>
            <p className="text-sm">Your fans are available to support you</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Image width={150} height={150} src="/coin.gif" className=" pb-6 pl-3" alt="CoinGif" />
            <p className="font-bold pb-2">Fans want to Contribute</p>
            <p className="text-sm">Fans are willing to contribute financally</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Image width={100} height={100} src="/fan.gif" className="rounded-full my-8" alt="fanGif" />
            <p className="font-bold pb-2">Fans want to collaborate</p>
            <p className="text-sm">Your fans are ready to collaborate with you</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
