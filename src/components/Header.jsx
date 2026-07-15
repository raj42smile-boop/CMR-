import { Heart } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-love text-white p-4 shadow-md sticky top-0 z-50 flex items-center justify-center gap-2">
      <Heart className="w-6 h-6 fill-white" />
      <h1 className="font-romantic text-2xl tracking-wide">Our Love Road Map</h1>
      <Heart className="w-6 h-6 fill-white" />
    </header>
  );
}
