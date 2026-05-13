import * as THREE from 'three';

const textureCache = new Map<string, THREE.Texture>();

export const loadTexture = (url: string): Promise<THREE.Texture> => {
  return new Promise((resolve, reject) => {
    if (textureCache.has(url)) {
      resolve(textureCache.get(url)!);
      return;
    }

    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (texture) => {
        textureCache.set(url, texture);
        resolve(texture);
      },
      undefined,
      (error) => reject(error)
    );
  });
};

export const preloadImages = async (
  urls: string[],
  onProgress?: (loaded: number, total: number) => void
): Promise<THREE.Texture[]> => {
  const textures: THREE.Texture[] = [];
  let loaded = 0;

  for (const url of urls) {
    try {
      const texture = await loadTexture(url);
      textures.push(texture);
      loaded++;
      if (onProgress) {
        onProgress(loaded, urls.length);
      }
    } catch (error) {
      console.error(`Failed to load image: ${url}`, error);
    }
  }

  return textures;
};