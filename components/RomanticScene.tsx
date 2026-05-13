'use client';

import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Float, 
  Stars,
  Sparkles,
  Html,
  Text
} from '@react-three/drei';
import * as THREE from 'three';

// Fullscreen Image Viewer Component
const ImageViewer = ({ imageUrl, message, onClose }: any) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg flex items-center justify-center"
      onClick={onClose}
      style={{ cursor: 'pointer' }}
    >
      <div className="relative max-w-[90vw] max-h-[90vh] mx-auto" onClick={(e) => e.stopPropagation()}>
        <div className="relative bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl p-4 md:p-6 shadow-2xl border border-white/20">
          <img 
            src={imageUrl} 
            alt={message}
            className="max-w-[85vw] max-h-[70vh] object-contain rounded-lg shadow-xl"
            style={{ maxHeight: 'calc(90vh - 150px)' }}
          />
          <div className="mt-4 text-center">
            <p className="text-pink-300 text-lg md:text-xl font-bold" style={{ fontFamily: 'cursive' }}>
              💕 {message} 💕
            </p>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-2 right-2 md:top-4 md:right-4 bg-white/20 hover:bg-white/30 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-white text-xl md:text-2xl transition-all duration-300 hover:scale-110 hover:rotate-90"
          >
            ✕
          </button>
        </div>
        <div className="text-center mt-4 text-white/50 text-sm">
          ❤️ Tap anywhere to close ❤️
        </div>
      </div>
    </div>
  );
};

// Simple HTML Text Component for Polaroid (to avoid loading issues)
const PolaroidText = ({ message, visible, hovered }: any) => {
  if (!visible) return null;
  
  return (
    <Html position={[0, -0.55, 0.08]} center>
      <div className="text-center" style={{
        fontFamily: 'cursive',
        fontSize: '10px',
        color: '#ff6b9d',
        background: 'white',
        padding: '2px 6px',
        borderRadius: '4px',
        whiteSpace: 'nowrap',
        opacity: hovered ? 1 : 0.85,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
        fontWeight: 'bold',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        {message}
      </div>
    </Html>
  );
};

// Click Indicator Component
const ClickIndicator = ({ visible }: any) => {
  if (!visible) return null;
  
  return (
    <Html position={[0, 0.68, 0.08]} center>
      <div className="text-center" style={{
        fontSize: '8px',
        color: '#fff',
        background: '#ff6b9d',
        padding: '2px 6px',
        borderRadius: '12px',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        fontWeight: 'bold'
      }}>
        📸 Click to view
      </div>
    </Html>
  );
};

// Polaroid Component
const Polaroid = ({ position, rotation, imageUrl, message, delay = 0, onImageClick, isViewerOpen }: any) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [isFrontFacing, setIsFrontFacing] = useState(true);
  
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (tex) => {
      tex.anisotropy = 1;
      tex.minFilter = THREE.LinearFilter;
      setTexture(tex);
    });
  }, [imageUrl]);
  
  useFrame(({ camera, clock }) => {
    if (groupRef.current && !isViewerOpen) {
      const time = clock.getElapsedTime() + delay;
      groupRef.current.position.y = position[1] + Math.sin(time * 1.5) * 0.05;
      
      // Check if front is facing camera (dot product)
      const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(groupRef.current.quaternion);
      const toCamera = new THREE.Vector3().subVectors(camera.position, groupRef.current.position).normalize();
      const dot = forward.dot(toCamera);
      setIsFrontFacing(dot > 0.2);
    }
  });
  
  const showText = !isViewerOpen && isFrontFacing;
  
  return (
    <group 
      ref={groupRef} 
      position={position} 
      rotation={rotation}
      onPointerOver={() => !isViewerOpen && setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => !isViewerOpen && onImageClick(imageUrl, message)}
    >
      {/* Polaroid frame */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 1.2, 0.05]} />
        <meshStandardMaterial color="#fff" roughness={0.3} />
      </mesh>
      
      {/* Front Photo area */}
      <mesh position={[0, 0.1, 0.04]}>
        <boxGeometry args={[0.85, 0.85, 0.02]} />
        {texture && <meshStandardMaterial map={texture} roughness={0.5} />}
      </mesh>
      
      {/* Solid back panel - completely blocks view */}
      <mesh position={[0, 0.1, -0.08]}>
        <boxGeometry args={[0.92, 0.92, 0.04]} />
        <meshStandardMaterial color="#d4d4d4" roughness={0.8} />
      </mesh>
      
      {/* Text - Only visible from front */}
      <PolaroidText message={message} visible={showText} hovered={hovered} />
      
      {/* Click indicator - Only visible from front when hovered */}
      {showText && hovered && <ClickIndicator visible={true} />}
    </group>
  );
};

// Floating Hearts
const FloatingHearts = ({ isViewerOpen }: any) => {
  const heartsRef = useRef<THREE.Group>(null);
  const heartCount = 30;
  
  const hearts = [];
  for (let i = 0; i < heartCount; i++) {
    const angle = (i / heartCount) * Math.PI * 2;
    const radius = 2.5 + Math.random() * 1.5;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = (Math.random() - 0.5) * 3;
    
    hearts.push(
      <Float key={i} speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[x, y, z]}>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshStandardMaterial color="#ff6b9d" emissive="#ff3366" emissiveIntensity={0.3} />
        </mesh>
      </Float>
    );
  }
  
  useFrame((state) => {
    if (heartsRef.current && !isViewerOpen) {
      heartsRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });
  
  if (isViewerOpen) return null;
  
  return <group ref={heartsRef}>{hearts}</group>;
};

// Center Photo Click Indicator
const CenterClickIndicator = ({ visible }: any) => {
  if (!visible) return null;
  
  return (
    <Html position={[0, -1.2, 0]} center>
      <div className="text-center" style={{
        fontSize: '10px',
        color: '#ff6b9d',
        background: 'white',
        padding: '4px 12px',
        borderRadius: '20px',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        fontWeight: 'bold',
        fontFamily: 'cursive',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        ❤️ Click to view fullscreen ❤️
      </div>
    </Html>
  );
};

// Center Photo
const CenterPhoto = ({ imageUrl, onImageClick, isViewerOpen }: any) => {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const [isFrontFacing, setIsFrontFacing] = useState(true);
  
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (tex) => {
      tex.anisotropy = 1;
      setTexture(tex);
    });
  }, [imageUrl]);
  
  useFrame(({ camera, clock }) => {
    if (groupRef.current && !isViewerOpen) {
      groupRef.current.position.y = -0.3 + Math.sin(clock.getElapsedTime()) * 0.03;
      
      const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(groupRef.current.quaternion);
      const toCamera = new THREE.Vector3().subVectors(camera.position, groupRef.current.position).normalize();
      const dot = forward.dot(toCamera);
      setIsFrontFacing(dot > 0.2);
    }
  });
  
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <group 
        ref={groupRef}
        position={[0, -0.3, 0]}
        rotation={[0, 0, 0]}
        onPointerOver={() => !isViewerOpen && setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => !isViewerOpen && onImageClick(imageUrl, "Our Beautiful Love Story ❤️")}
      >
        {/* Frame */}
        <mesh position={[0, 0, -0.1]} castShadow>
          <boxGeometry args={[2.2, 2.7, 0.1]} />
          <meshStandardMaterial color="#ffd4e5" roughness={0.2} />
        </mesh>
        
        {/* Front Photo */}
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[1.9, 2.2, 0.05]} />
          {texture && <meshStandardMaterial map={texture} roughness={0.3} />}
        </mesh>
        
        {/* Solid back panel */}
        <mesh position={[0, 0.15, -0.1]}>
          <boxGeometry args={[1.95, 2.25, 0.05]} />
          <meshStandardMaterial color="#e8d4e0" roughness={0.7} />
        </mesh>
        
        {/* Decoration */}
        {[...Array(6)].map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 1.4;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          return (
            <mesh key={i} position={[x, 0.15, z]}>
              <sphereGeometry args={[0.06, 6, 6]} />
              <meshStandardMaterial color="#ff6b9d" emissive="#ff3366" />
            </mesh>
          );
        })}
        
        {/* Click indicator - Only visible from front */}
        {!isViewerOpen && isFrontFacing && hovered && <CenterClickIndicator visible={true} />}
      </group>
    </Float>
  );
};

// Polaroids Ring
const PolaroidsRing = ({ images, onImageClick, isViewerOpen }: any) => {
  return (
    <group>
      {images.map((img: any, index: number) => {
        const angle = (index / images.length) * Math.PI * 2;
        const radius = 3.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 0.3;
        
        const rotY = -angle + Math.PI / 2;
        
        return (
          <Polaroid
            key={index}
            position={[x, y, z]}
            rotation={[0.1, rotY, 0.05]}
            imageUrl={img.url}
            message={img.message}
            delay={index * 0.3}
            onImageClick={onImageClick}
            isViewerOpen={isViewerOpen}
          />
        );
      })}
    </group>
  );
};

// Main Scene Component
const RomanticSceneContent = ({ centerPhoto, polaroids, onImageClick, isViewerOpen }: any) => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <pointLight position={[-2, 2, 2]} color="#ff6b9d" intensity={0.4} />
      <pointLight position={[2, 2, -2]} color="#ffb347" intensity={0.4} />
      
      {/* Fog */}
      <fog attach="fog" args={['#1a1a2e', 10, 20]} />
      
      {/* Particles */}
      <Stars radius={20} depth={30} count={1000} factor={3} saturation={0.5} fade />
      {!isViewerOpen && <Sparkles count={150} scale={10} size={0.15} speed={0.2} color="#ff88aa" />}
      <FloatingHearts isViewerOpen={isViewerOpen} />
      
      {/* Main content */}
      <CenterPhoto imageUrl={centerPhoto} onImageClick={onImageClick} isViewerOpen={isViewerOpen} />
      <PolaroidsRing images={polaroids} onImageClick={onImageClick} isViewerOpen={isViewerOpen} />
      
      {/* Title text - HIDDEN when viewer is open */}
      {!isViewerOpen && (
        <Html position={[0, 2.8, 0]} center>
          <div className="text-center pointer-events-none">
            <h1 className="text-2xl md:text-3xl font-bold whitespace-nowrap" style={{
              fontFamily: 'cursive',
              background: 'linear-gradient(135deg, #ff6b9d, #ffb347)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 20px rgba(255,107,157,0.3)'
            }}>
              Happy 3 Months! ❤️
            </h1>
          </div>
        </Html>
      )}
      
      {/* Camera Controls */}
      <OrbitControls 
        enableZoom={!isViewerOpen}
        enablePan={false}
        zoomSpeed={0.5}
        rotateSpeed={0.8}
        autoRotate={false}
        maxPolarAngle={Math.PI / 2}
        minDistance={4}
        maxDistance={12}
      />
    </>
  );
};

// Main Component
export default function RomanticScene({ centerPhoto, polaroids }: any) {
  const [mounted, setMounted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ url: string; message: string } | null>(null);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const handleImageClick = (url: string, message: string) => {
    setSelectedImage({ url, message });
  };
  
  const handleCloseViewer = () => {
    setSelectedImage(null);
  };
  
  const isViewerOpen = selectedImage !== null;
  
  if (!mounted) {
    return null;
  }
  
  return (
    <>
      <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
        <Canvas
          camera={{ position: [0, 1, 9], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ 
            powerPreference: "high-performance",
            antialias: false
          }}
          style={{ background: 'linear-gradient(to bottom, #1a1a2e, #16213e)' }}
        >
          <RomanticSceneContent 
            centerPhoto={centerPhoto} 
            polaroids={polaroids}
            onImageClick={handleImageClick}
            isViewerOpen={isViewerOpen}
          />
        </Canvas>
      </div>
      
      {/* Fullscreen Image Viewer */}
      {selectedImage && (
        <ImageViewer 
          imageUrl={selectedImage.url}
          message={selectedImage.message}
          onClose={handleCloseViewer}
        />
      )}
    </>
  );
}