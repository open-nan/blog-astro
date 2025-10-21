// Three.js粒子效果SDK类型定义
export interface ParticleConfig {
  // 粒子数量
  particleCount?: number;
  
  // 粒子大小
  particleSize?: number;
  
  // 粒子透明度
  particleOpacity?: number;
  
  // 粒子颜色饱和度
  saturation?: number;
  
  // 粒子亮度
  lightness?: number;
  
  // 引力强度
  gravityStrength?: number;
  
  // 鼠标排斥力强度
  mouseRepelStrength?: number;
  
  // 鼠标排斥范围
  mouseRepelRadius?: number;
  
  // 边界大小
  boundarySize?: number;
  
  // 相机旋转速度
  cameraRotationSpeed?: number;
  
  // 是否启用相机旋转
  enableCameraRotation?: boolean;
  
  // 背景颜色
  backgroundColor?: string;
}

export interface Particle {
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  mass: number;
}

export interface ParticleSystemOptions {
  container: HTMLElement;
  config?: ParticleConfig;
}

export interface MousePosition {
  x: number;
  y: number;
}

// Shader相关类型定义
export interface ShaderConfig {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, any>;
  attributes?: Record<string, any>;
}

export interface ParticleShaderOptions {
  shaderConfig?: ShaderConfig;
  shaderPreset?: 'basicParticle' | 'glowingParticle' | 'nebulaParticle';
}

export interface ParticleSystemOptions {
  container: HTMLElement;
  config?: ParticleConfig;
  shaderOptions?: ParticleShaderOptions;
}