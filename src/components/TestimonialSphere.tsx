import { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Quote, Star, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
}

const reviews: Review[] = [
  { id: 1, name: "Priya & Rahul", text: "Jagga Productions captured our wedding so beautifully. Every moment feels alive, and the cinematic quality is breathtaking.", rating: 5 },
  { id: 2, name: "Amit S.", text: "Professional, creative and very patient. They managed to handle our huge family with such ease! Best photographers in Yamunanagar!", rating: 5 },
  { id: 3, name: "Simran K.", text: "Their eye for detail is unmatched. The albums we received are like luxury fashion magazines. Highly impressed!", rating: 5 },
  { id: 4, name: "Karan & Mehak", text: "Exceeded all our expectations. The candid shots are our favorites—they captured emotions we didn't even notice.", rating: 5 },
  { id: 5, name: "Anjali", text: "The team is so friendly and they make you feel so comfortable. It felt like having friends around who happen to be amazing with cameras.", rating: 5 },
  { id: 6, name: "Vikram", text: "Beautiful portraits. The lighting and composition in every shot are perfect. Essential for anyone wanting premium memories.", rating: 5 },
  { id: 7, name: "Sneha V.", text: "Amazing experience! They really understood our vision for a minimalist but royal wedding theme perfectly.", rating: 5 },
  { id: 8, name: "Rajesh", text: "Truly the best. From pre-wedding to the reception, every event was covered with absolute perfection and style.", rating: 5 },
];

function TestimonialItem({ 
  review, 
  position, 
  onClick 
}: { 
  review: Review; 
  position: THREE.Vector3; 
  onClick: (review: Review) => void 
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Html transform occlude distanceFactor={10} zIndexRange={[0, 100]}>
          <motion.div
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            onClick={() => onClick(review)}
            className={`
              w-64 p-6 cursor-pointer transition-all duration-500 rounded-xl
              ${hovered ? 'bg-accent text-black scale-110 shadow-2xl' : 'bg-glass backdrop-blur-md text-primary shadow-xl border border-border'}
            `}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Quote className={`w-6 h-6 mb-4 ${hovered ? 'text-black/40' : 'text-accent'}`} />
            <p className="text-[13px] font-bold leading-relaxed mb-4 line-clamp-3">
              "{review.text}"
            </p>
            <div className="flex justify-between items-center border-t border-current/10 pt-4">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-extrabold">{review.name}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-2 h-2 fill-current ${i < review.rating ? 'opacity-100' : 'opacity-20'}`} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Html>
      </Float>
    </group>
  );
}

function SphereContent({ onSelect }: { onSelect: (review: Review) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const radius = 8;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  const positions = useMemo(() => {
    const pos: THREE.Vector3[] = [];
    const count = reviews.length;
    for (let i = 0; i < count; i++) {
        const phi = Math.acos(-1 + (2 * i) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        pos.push(new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        ));
    }
    return pos;
  }, []);

  return (
    <group ref={groupRef}>
      {reviews.map((review, i) => (
        <TestimonialItem 
          key={review.id} 
          review={review} 
          position={positions[i]} 
          onClick={onSelect} 
        />
      ))}
    </group>
  );
}

export function TestimonialSphere() {
  const [selected, setSelected] = useState<Review | null>(null);

  return (
    <div className="relative w-full h-[800px] bg-bg overflow-hidden select-none">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="shape s1 !opacity-20" />
        <div className="shape s2 !opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/20 rounded-full animate-pulse" />
      </div>

      <div className="absolute top-24 left-1/2 -translate-x-1/2 text-center z-10 w-full px-6">
        <span className="hero-label !mb-4">Love Notes</span>
        <h2 className="text-5xl md:text-7xl font-bold text-primary uppercase tracking-tighter">
          Celebrated by <b>You</b>
        </h2>
      </div>

      <div className="w-full h-full">
        <Suspense fallback={null}>
          <Canvas dpr={[1, 2]}>
            <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <SphereContent onSelect={setSelected} />
          </Canvas>
        </Suspense>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bg/80 backdrop-blur-2xl"
            onClick={() => setSelected(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-bg border border-border max-w-2xl w-full p-8 md:p-16 rounded-2xl luxury-shadow relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
              <Quote className="w-12 h-12 md:w-16 md:h-16 text-accent mb-8" />
              <p className="text-2xl md:text-3xl font-bold text-primary leading-snug mb-12">
                "{selected.text}"
              </p>
              <div className="flex items-center gap-6">
                <div className="flex-1 h-px bg-border" />
                <div className="text-right">
                    <h4 className="text-lg font-bold uppercase tracking-widest text-accent">{selected.name}</h4>
                    <p className="text-[10px] text-primary/40 uppercase tracking-[0.3em] font-bold">Featured Wedding Note</p>
                </div>
              </div>
              <button 
                onClick={() => setSelected(null)}
                className="absolute top-8 right-8 text-primary/20 hover:text-accent transition-colors"
                aria-label="Close"
              >
                <div className="w-10 h-10 border border-current rounded-full flex items-center justify-center">
                  <X className="w-5 h-5" />
                </div>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-primary/20 font-bold">
        Explore Cinematic Feedback
      </div>
    </div>
  );
}
