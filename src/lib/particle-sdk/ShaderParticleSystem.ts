// Shader粒子系统核心类
import type { ParticleConfig, ParticleSystemOptions, Particle, MousePosition, ParticleShaderOptions } from './types';
import { ParticleShader } from './shaders';
import { baseShaders } from './shaders';

// 默认配置
const defaultConfig: Required<ParticleConfig> = {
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

export class ShaderParticleSystem {
  private options: ParticleSystemOptions;
  private container: HTMLElement;
  private config: Required<ParticleConfig>;
  private shaderOptions: ParticleShaderOptions;
  
  // Three.js相关属性
  private THREE: any;
  private scene: any;
  private camera: any;
  private renderer: any;
  private particleShader!: ParticleShader;
  private particles: any[] = [];
  private mousePosition: MousePosition = { x: 0, y: 0 };
  private animationId?: number;
  private startTime: number;
  
  constructor(options: ParticleSystemOptions & { THREE: any }) {
    this.options = options;
    this.container = options.container;
    this.config = { ...defaultConfig, ...options.config };
    this.shaderOptions = options.shaderOptions || {};
    
    // 从options中获取Three.js实例
    this.THREE = options.THREE;
    this.startTime = Date.now();
    
    this.init();
  }

  private init(): void {
    if (!this.THREE) {
      console.error('Three.js instance not found');
      return;
    }

    // 创建场景、相机和渲染器
    this.scene = new this.THREE.Scene();
    this.camera = new this.THREE.PerspectiveCamera(75, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
    this.renderer = new this.THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);
    
    // 设置相机位置
    this.camera.position.z = 50;
    
    // 创建Shader粒子系统
    this.createShaderParticles();
    
    // 设置事件监听
    this.setupEventListeners();
    
    // 开始动画
    this.startAnimation();
  }

  private createShaderParticles(): void {
    const { particleCount } = this.config;
    
    // 选择Shader配置
    let shaderConfig;
    if (this.shaderOptions.shaderConfig) {
      shaderConfig = this.shaderOptions.shaderConfig;
    } else {
      // 使用预设Shader
      const preset = this.shaderOptions.shaderPreset || 'basicParticle';
      shaderConfig = baseShaders[preset];
    }
    
    // 创建Shader粒子系统
    this.particleShader = new ParticleShader(this.THREE, shaderConfig, particleCount);
    this.particles = this.particleShader.getParticles();
    
    // 设置初始uniforms
    this.particleShader.updateUniforms({
      color: { x: 1.0, y: 1.0, z: 1.0 },
      opacity: this.config.particleOpacity
    });
    
    // 添加到场景
    this.scene.add(this.particleShader.getParticleSystem());
  }

  private setupEventListeners(): void {
    // 鼠标移动事件
    this.container.addEventListener('mousemove', (event) => {
      const rect = this.container.getBoundingClientRect();
      this.mousePosition.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.mousePosition.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    });
    
    this.container.addEventListener('mouseleave', () => {
      this.mousePosition.x = 0;
      this.mousePosition.y = 0;
    });
    
    // 窗口大小调整事件
    window.addEventListener('resize', () => {
      this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    });
  }

  private animate = (): void => {
    this.animationId = requestAnimationFrame(this.animate);
    
    // 更新时间uniform
    const currentTime = (Date.now() - this.startTime) * 0.001;
    this.particleShader.updateTime(currentTime);
    
    // 更新粒子位置
    this.updateParticles();
    
    // 相机旋转
    if (this.config.enableCameraRotation) {
      this.camera.position.x = Math.sin(Date.now() * this.config.cameraRotationSpeed) * 50;
      this.camera.position.z = Math.cos(Date.now() * this.config.cameraRotationSpeed) * 50;
      this.camera.lookAt(0, 0, 0);
    }
    
    // 渲染场景
    this.renderer.render(this.scene, this.camera);
  };

  private updateParticles(): void {
    const { gravityStrength, mouseRepelStrength, mouseRepelRadius, boundarySize } = this.config;

    for (let i = 0; i < this.particles.length; i++) {
      const particle = this.particles[i];
      
      // 重置加速度
      const acceleration = { x: 0, y: 0, z: 0 };
      
      // 三体引力计算
      for (let j = 0; j < this.particles.length; j++) {
        if (i === j) continue;
        
        const otherParticle = this.particles[j];
        
        // 计算距离向量
        const dx = otherParticle.position.x - particle.position.x;
        const dy = otherParticle.position.y - particle.position.y;
        const dz = otherParticle.position.z - particle.position.z;
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        
        if (distance > 0.1) {
          // 引力计算
          const force = otherParticle.mass / (distance * distance);
          const normalizedX = dx / distance;
          const normalizedY = dy / distance;
          const normalizedZ = dz / distance;
          
          acceleration.x += normalizedX * force * gravityStrength;
          acceleration.y += normalizedY * force * gravityStrength;
          acceleration.z += normalizedZ * force * gravityStrength;
        }
      }
      
      // 鼠标排斥力
      const mouseX = this.mousePosition.x * boundarySize;
      const mouseY = this.mousePosition.y * boundarySize;
      const mouseDx = particle.position.x - mouseX;
      const mouseDy = particle.position.y - mouseY;
      const mouseDz = particle.position.z;
      const mouseDistance = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy + mouseDz * mouseDz);
      
      if (mouseDistance < mouseRepelRadius && mouseDistance > 0.1) {
        const mouseForce = 100 / (mouseDistance * mouseDistance);
        const normalizedMouseX = mouseDx / mouseDistance;
        const normalizedMouseY = mouseDy / mouseDistance;
        const normalizedMouseZ = mouseDz / mouseDistance;
        
        acceleration.x += normalizedMouseX * mouseForce * mouseRepelStrength;
        acceleration.y += normalizedMouseY * mouseForce * mouseRepelStrength;
        acceleration.z += normalizedMouseZ * mouseForce * mouseRepelStrength;
      }
      
      // 更新速度和位置
      particle.velocity.x += acceleration.x;
      particle.velocity.y += acceleration.y;
      particle.velocity.z += acceleration.z;
      
      particle.position.x += particle.velocity.x;
      particle.position.y += particle.velocity.y;
      particle.position.z += particle.velocity.z;
      
      // 边界检查
      if (Math.abs(particle.position.x) > boundarySize) {
        particle.position.x = Math.sign(particle.position.x) * boundarySize;
        particle.velocity.x *= -0.5;
      }
      if (Math.abs(particle.position.y) > boundarySize) {
        particle.position.y = Math.sign(particle.position.y) * boundarySize;
        particle.velocity.y *= -0.5;
      }
      if (Math.abs(particle.position.z) > boundarySize) {
        particle.position.z = Math.sign(particle.position.z) * boundarySize;
        particle.velocity.z *= -0.5;
      }
    }
    
    // 更新Shader粒子的位置
    this.particleShader.updateParticles(this.particles);
  }

  private startAnimation(): void {
    this.animate();
  }

  public stop(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = undefined;
    }
  }

  public updateConfig(newConfig: Partial<ParticleConfig>): void {
    this.config = { ...this.config, ...newConfig };
    
    // 更新Shader uniforms
    this.particleShader.updateUniforms({
      opacity: this.config.particleOpacity
    });
  }

  public updateShaderUniforms(uniforms: Record<string, any>): void {
    this.particleShader.updateUniforms(uniforms);
  }

  public changeShader(shaderConfig: any): void {
    // 停止当前动画
    this.stop();
    
    // 从场景中移除当前粒子系统
    if (this.particleShader && this.particleShader.getParticleSystem()) {
      this.scene.remove(this.particleShader.getParticleSystem());
    }
    
    // 创建新的Shader粒子系统
    this.createShaderParticles();
    
    // 重新开始动画
    this.startAnimation();
  }

  public destroy(): void {
    this.stop();
    
    if (this.renderer) {
      this.container.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
    
    // Shader粒子的清理由垃圾回收处理
  }
}