import  Image from "next/image";
import Tag from "@/app/compoents/Tag";
import FeatureCard from "@/app/compoents/FeatureCard";
import Avatar1 from '@/app/assets/images/avatar-ashwin-santiago.jpg'
import Avatar2 from '@/app/assets/images/avatar-lula-meyers.jpg'
import Avatar3 from '@/app/assets/images/avatar-florence-shaw.jpg'
import Avatar  from "@/app/compoents/Avatar";
import Key from "@/app/compoents/Key";

const features = [
    "Asset Library",
    "Code Preview",
    "Flow Mode",
    "Smart Sync",
    "Auto Layout",
    "Fast Search",
    "Smart Guides",
];

export default function Features() {
    return(
        <section className="py-24">
             <div className="container">
                <div className="flex justify-center ">
                    <Tag>Features</Tag>

                </div>
<h2 className="text-6xl font-medium text-white text-center mt-6 max-w-2xl mx-auto">Where power meets
     <span className="text-lime-400">simplicity</span></h2>
    <div className="mt-12  grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-8">
        <FeatureCard title="Real-time Collaboration" description="Work together seamlessly with conflict-free team editing" className="md:col-span-2 lg:col-span-1 ">
<div className="aspect-vedio flex items-center justify-center">
    <Avatar className="z-40">
  <Image src={Avatar1} alt="Avatar 1" className="rounded-full"/>      
    </Avatar>
     <Avatar className="-ml-6 border-indigo-500 z-30">
  <Image src={Avatar2} alt="Avatar 2" className="rounded-full" />      
    </Avatar>
     <Avatar className="-ml-6 border-amber-500 z-20">
  <Image src={Avatar3} alt="Avatar 3" className="rounded-full"/>      
    </Avatar>
    <Avatar className="-ml-6 border-transparent">
        <div className="size-full bg-neutral-700 rounded-full inline-flex  items-center justify-center gap-1">
            {Array.from({length:3}).map((_,i) =>(
 <span  className="size-1.5 rounded-full bg-white inline-flex" key={i}></span>
) )}
           

        </div>
    </Avatar>
</div>
</FeatureCard>

    <FeatureCard title="Interactive Prototyping"
     description="Engage your client with prototype that react to user actions" 
     className="md:col-span-2 lg:col-span-1"
     >
<div className="aspect-vedio flex items-center justify-center">
    <p className="text-4xl font-extrabold text-white/20 text-center">We've achieved {""}
    <span className="bg-gradient-to-r from-purple-400 to-pink-400  bg-clip-text text-transparent ">incredible</span> growth this year </p>
</div>
</FeatureCard>
    <FeatureCard title="Kryboard Quick Actions" 
    description="Prowerfull commands to help you create designs mor quickly"
    className="md:col-span-2 col-start-2 lg:col-span-1 lg:col-start-auto"
    >
<div className="aspect-vedio flex justify-center items-center gap-4">
    <Key className="w-28">shift</Key>
    <Key>alt</Key>
    <Key>C</Key>
</div>
</FeatureCard>
    </div>

  
    
<div className="mt-8 text-white flex flex-wrap gap-3 justify-center">
  {features.map((feature) => (
    <div key={feature}>
      <span className="bg-neutral-900 border font-medium border-white/10 inline-flex px-3 md:px-5 md:py-2 py-1.5 rounded-2xl gap-3 items-center">
              <span className="bg-lime-400 text-neutral-950 size-5 rounded-full inline-flex items-center justify-center text-xl">&#10038;</span>

        {feature}
      </span>
    </div>
  ))}
</div>

            </div>
        </section>
    )
}
