// Three.js粒子效果SDK主入口
import { ParticleSystem } from './ParticleSystem';
import { ShaderParticleSystem } from './ShaderParticleSystem';
import type { ParticleConfig, ParticleSystemOptions, ShaderConfig, ParticleShaderOptions } from './types';

export { ParticleSystem, ShaderParticleSystem };
export type { ParticleConfig, ParticleSystemOptions, ShaderConfig, ParticleShaderOptions };

/**
 * 创建粒子效果实例
 * @param container - 容器元素
 * @param config - 配置选项
 * @returns 粒子系统实例
 */
export async function createParticleSystem(container: HTMLElement, config?: ParticleConfig) {
  // 动态导入Three.js以避免打包问题
  const THREE = await import('three');
  
  // 创建粒子系统实例
  const particleSystem = new ParticleSystem({ container, config, THREE });
  
  return particleSystem;
}

/**
 * 创建Shader粒子效果实例
 * @param container - 容器元素
 * @param config - 配置选项
 * @param shaderOptions - Shader选项
 * @returns Shader粒子系统实例
 */
export async function createShaderParticleSystem(
  container: HTMLElement, 
  config?: ParticleConfig,
  shaderOptions?: ParticleShaderOptions
) {
  // 动态导入Three.js以避免打包问题
  const THREE = await import('three');
  
  // 创建Shader粒子系统实例
  const particleSystem = new ShaderParticleSystem({ 
    container, 
    config, 
    shaderOptions,
    THREE 
  });
  
  return particleSystem;
}

/**
 * 默认配置
 */
export const defaultConfig: import('./types').ParticleConfig = {
  particleCount: 500,
  particleSize: 0.5,
  particleOpacity: 0.8,
  saturation: 0.8,
  lightness: 0.7,
  gravityStrength: 0.001,
  mouseRepelStrength: 0.1,
  mouseRepelRadius: 20,
  boundarySize: 60,
  cameraRotationSpeed: 0.0001,
  enableCameraRotation: true,
  backgroundColor: '#000011'
};

/**
 * 预设配置
 */
export const presets = {
  // 星空效果
  starryNight: {
    particleCount: 800,
    particleSize: 0.3,
    particleOpacity: 0.9,
    saturation: 0.6,
    lightness: 0.8,
    gravityStrength: 0.0005,
    mouseRepelStrength: 0.05,
    cameraRotationSpeed: 0.00005
  },
  
  // 混沌效果
  chaos: {
    particleCount: 300,
    particleSize: 0.8,
    particleOpacity: 0.7,
    saturation: 0.9,
    lightness: 0.6,
    gravityStrength: 0.002,
    mouseRepelStrength: 0.2,
    cameraRotationSpeed: 0.0002
  },
  
  // 柔和效果
  soft: {
    particleCount: 200,
    particleSize: 1.0,
    particleOpacity: 0.5,
    saturation: 0.4,
    lightness: 0.9,
    gravityStrength: 0.0003,
    mouseRepelStrength: 0.08,
    cameraRotationSpeed: 0.00008
  }
};