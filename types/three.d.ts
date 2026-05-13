import { Object3D, Material, Geometry } from 'three';

// Extend Three.js types for custom objects
declare module 'three' {
  interface Object3D {
    userData: {
      [key: string]: any;
      isPolaroid?: boolean;
      rotationSpeed?: number;
      floatSpeed?: number;
      originalPosition?: THREE.Vector3;
    };
  }

  interface Material {
    emissiveIntensity?: number;
    isCustomMaterial?: boolean;
  }
}

// Custom type for Polaroid props
export interface PolaroidProps {
  position: [number, number, number];
  rotation: [number, number, number];
  imageUrl: string;
  message: string;
  delay?: number;
  scale?: number;
  onHover?: (isHovered: boolean) => void;
}

// Custom type for Heart particle props
export interface HeartParticleProps {
  count?: number;
  color?: string;
  size?: number;
  speed?: number;
  position?: [number, number, number];
}

// Custom type for Floating text props
export interface FloatingTextProps {
  text: string;
  position?: [number, number, number];
  color?: string;
  size?: number;
  speed?: number;
}

// Type for loading states
export interface LoadingState {
  isLoading: boolean;
  progress: number;
  error: string | null;
}

// Type for romantic scene props
export interface RomanticSceneProps {
  centerPhoto: string;
  polaroids: Array<{
    url: string;
    message: string;
  }>;
  audioUrl: string;
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

// Type for animation configuration
export interface AnimationConfig {
  duration: number;
  delay: number;
  easing: 'linear' | 'easeInOut' | 'bounce';
  loop: boolean;
}

// Type for particle system configuration
export interface ParticleConfig {
  count: number;
  color: string | string[];
  size: number;
  speed: number;
  opacity: number;
  blending: 'normal' | 'additive';
}