import Image from "next/image";
import logoImage from '@/app/assets/images/logo.svg'
const footerLinks = [
    { href: "#", label: "Contact" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms & Conditions" },
];

export default function Footer() {
    return(
 <section className="py-16">
 <div className="container">
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-6">
        <div>
     <Image src={logoImage} alt="Layers logo" className="h-9  md:h-auto w-auto ml-2"/> 
                        
                    </div>
                    <div>
             <nav className="flex gap-6 ">
        {footerLinks.map(Link =>(
            <a href="Link.href" className="text-white/50 text-sm ">{Link.label}</a>
        ))}        
                </nav>           
                    </div>
                </div>


            </div>
        </section>
    );
}
