import Link from 'next/link';
import Container from '../structural/Container';

export default function Footer() {
  return (
    <footer className="bg-surface text-text">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-heading font-bold font-heading">Nailgyatsang</h3>
              <p className="text-sm font-body">Cute, clean and long-lasting nails made in a cozy home studio in Luzern. Good vibes only. 💅✨</p>
            </div>
            
            <div className="flex flex-col gap-4">
              <h3 className="text-heading font-semibold font-heading">Services</h3>
              <ul className="flex flex-col gap-2 text-sm font-body">
                <li><Link href="#features" className="hover:text-heading transition-colors">Gel Nails</Link></li>
                <li><Link href="#features" className="hover:text-heading transition-colors">Acrylic Extensions</Link></li>
                <li><Link href="#features" className="hover:text-heading transition-colors">Nail Art</Link></li>
                <li><Link href="#pricing" className="hover:text-heading transition-colors">Pricing</Link></li>
              </ul>
            </div>
            
            <div className="flex flex-col gap-4">
              <h3 className="text-heading font-semibold font-heading">Salon</h3>
              <ul className="flex flex-col gap-2 text-sm font-body">
                <li><Link href="#" className="hover:text-heading transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-heading transition-colors">Location</Link></li>
                <li><Link href="#pricing" className="hover:text-heading transition-colors">Book Appointment</Link></li>
                <li><Link href="#" className="hover:text-heading transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div className="flex flex-col gap-4">
              <h3 className="text-heading font-semibold font-heading">Legal</h3>
              <ul className="flex flex-col gap-2 text-sm font-body">
                <li><Link href="#" className="hover:text-heading transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-heading transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-surface-alt text-sm text-center font-body">
            <p>&copy; {new Date().getFullYear()} Nailgyatsang. All rights reserved.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

