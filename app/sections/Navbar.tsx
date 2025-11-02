import Image from "next/image";
import logoImage from "@/app/assets/images/logo.svg";
import Button from '@/app/compoents/Button'
export default function Home() {
  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Features", href: "#features" },
    { label: "Integration", href: "#integration" },
    { label: "FAQS", href: "#faqs" }
  ];

  return (
    <section className="py-4  lg:py-8">
<div className="container mx-auto px-4 max-w-5xl md:ml-10 lg:ml-50">

        <div className="grid grid-cols-2  lg:grid-cols-3  border border-white/15 rounded-full p-2 px-4  md:pr-2 items-center">
          <div className="flex items-center"> 
           <Image src={logoImage} alt="Layers logo" className="h-9  md:h-auto w-auto ml-2"/> 
          </div>
<div className="lg:flex justify-center  items-center hidden ">
    <nav className="flex gap-6 font-medium text-white ">
      {navLinks.map((link) => (
        <a href={link.href} key={link.label}>
          {link.label}
        </a>
      ))}
    </nav>

</div>
   <div className="flex justify-end gap-4">
<svg className="mr-2 md:hidden" width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Menu" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="5" width="18" height="2" rx="1" fill="#ffffff"/>
  <rect x="3" y="11" width="18" height="2" rx="1" fill="#ffffff"/>
  <rect x="3" y="17" width="18" height="2" rx="1" fill="#ffffff"/>
</svg>
<Button variant="secondary" className="hidden md:inline-flex items-center">Log In</Button>
<Button variant="primary" className="hidden md:inline-flex items-center">Sign Up</Button>


        </div>

        </div>
     
      </div>


    </section>
  );
}
