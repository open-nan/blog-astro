// Shader粒子效果类型定义和基础Shader

// Shader配置接口
export interface ShaderConfig {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, any>;
  attributes?: Record<string, any>;
}

// 基础Shader预设
export const baseShaders = {
  // 基础粒子Shader
  basicParticle: {
    vertexShader: `
      attribute float size;
      attribute vec3 customColor;
      varying vec3 vColor;
      
      void main() {
        vColor = customColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float opacity;
      varying vec3 vColor;
      
      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        if (length(coord) > 0.5) discard;
        
        gl_FragColor = vec4(vColor * color, opacity);
      }
    `,
    uniforms: {
      color: { value: { x: 1.0, y: 1.0, z: 1.0 } },
      opacity: { value: 0.8 }
    }
  },
  
  // 发光粒子Shader
  glowingParticle: {
    vertexShader: `
      attribute float size;
      attribute vec3 customColor;
      varying vec3 vColor;
      varying float vSize;
      
      void main() {
        vColor = customColor;
        vSize = size;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float opacity;
      uniform float time;
      varying vec3 vColor;
      varying float vSize;
      
      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        float dist = length(coord);
        
        // 发光效果
        float glow = (1.0 - dist * 2.0) * 0.5;
        float pulse = sin(time * 2.0) * 0.1 + 0.9;
        
        if (dist > 0.5) discard;
        
        vec3 finalColor = vColor * color * (1.0 + glow) * pulse;
        gl_FragColor = vec4(finalColor, opacity * (1.0 - dist * 1.5));
      }
    `,
    uniforms: {
      color: { value: { x: 1.0, y: 1.0, z: 1.0 } },
      opacity: { value: 0.8 },
      time: { value: 0.0 }
    }
  },
  
  // 星云效果Shader
  nebulaParticle: {
    vertexShader: `
      attribute float size;
      attribute vec3 customColor;
      attribute float alpha;
      varying vec3 vColor;
      varying float vAlpha;
      
      void main() {
        vColor = customColor;
        vAlpha = alpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (400.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float opacity;
      uniform float time;
      varying vec3 vColor;
      varying float vAlpha;
      
      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        float dist = length(coord);
        
        // 星云效果
        float noise = sin(coord.x * 10.0 + time) * cos(coord.y * 10.0 + time) * 0.1;
        float edge = smoothstep(0.4, 0.5, dist);
        
        if (dist > 0.5) discard;
        
        vec3 finalColor = vColor * color * (1.0 + noise);
        float finalAlpha = vAlpha * opacity * (1.0 - edge);
        
        gl_FragColor = vec4(finalColor, finalAlpha);
      }
    `,
    uniforms: {
      color: { value: { x: 1.0, y: 1.0, z: 1.0 } },
      opacity: { value: 0.6 },
      time: { value: 0.0 }
    }
  }
};

// Shader材质类
export class ShaderMaterial {
  private THREE: any;
  private shaderConfig: ShaderConfig;
  private material: any;
  
  constructor(THREE: any, shaderConfig: ShaderConfig) {
    this.THREE = THREE;
    this.shaderConfig = shaderConfig;
    this.createMaterial();
  }
  
  private createMaterial(): void {
    // 转换uniforms格式
    const uniforms: Record<string, any> = {};
    Object.entries(this.shaderConfig.uniforms || {}).forEach(([key, value]) => {
      if (typeof value.value === 'object' && value.value.x !== undefined) {
        uniforms[key] = { value: new this.THREE.Vector3(value.value.x, value.value.y, value.value.z) };
      } else {
        uniforms[key] = { value: value.value };
      }
    });
    
    this.material = new this.THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: this.shaderConfig.vertexShader,
      fragmentShader: this.shaderConfig.fragmentShader,
      transparent: true,
      blending: this.THREE.AdditiveBlending,
      depthWrite: false
    });
  }
  
  getMaterial(): any {
    return this.material;
  }
  
  updateUniforms(uniforms: Record<string, any>): void {
    Object.entries(uniforms).forEach(([key, value]) => {
      if (this.material.uniforms[key]) {
        if (value.x !== undefined && this.material.uniforms[key].value instanceof this.THREE.Vector3) {
          this.material.uniforms[key].value.set(value.x, value.y, value.z);
        } else {
          this.material.uniforms[key].value = value;
        }
      }
    });
  }
}

// 粒子Shader类
export class ParticleShader {
  private THREE: any;
  private shaderMaterial: ShaderMaterial;
  private geometry: any;
  private particleSystem: any;
  private particles: any[] = [];
  
  constructor(THREE: any, shaderConfig: ShaderConfig, particleCount: number) {
    this.THREE = THREE;
    this.shaderMaterial = new ShaderMaterial(THREE, shaderConfig);
    this.createGeometry(particleCount);
    this.createParticleSystem();
  }
  
  private createGeometry(particleCount: number): void {
    this.geometry = new this.THREE.BufferGeometry();
    
    // 位置
    const positions = new Float32Array(particleCount * 3);
    // 大小
    const sizes = new Float32Array(particleCount);
    // 颜色
    const colors = new Float32Array(particleCount * 3);
    // 透明度
    const alphas = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // 随机位置
      positions[i3] = (Math.random() - 0.5) * 100;
      positions[i3 + 1] = (Math.random() - 0.5) * 100;
      positions[i3 + 2] = (Math.random() - 0.5) * 100;
      
      // 随机大小
      sizes[i] = Math.random() * 2 + 0.5;
      
      // 随机颜色
      const hue = Math.random();
      const color = new this.THREE.Color().setHSL(hue, 0.8, 0.7);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
      
      // 随机透明度
      alphas[i] = Math.random() * 0.5 + 0.3;
      
      this.particles.push({
        position: { x: positions[i3], y: positions[i3 + 1], z: positions[i3 + 2] },
        velocity: { 
          x: (Math.random() - 0.5) * 0.1,
          y: (Math.random() - 0.5) * 0.1,
          z: (Math.random() - 0.5) * 0.1
        },
        mass: Math.random() * 2 + 1,
        size: sizes[i],
        color: { r: color.r, g: color.g, b: color.b },
        alpha: alphas[i]
      });
    }
    
    this.geometry.setAttribute('position', new this.THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('size', new this.THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('customColor', new this.THREE.BufferAttribute(colors, 3));
    this.geometry.setAttribute('alpha', new this.THREE.BufferAttribute(alphas, 1));
  }
  
  private createParticleSystem(): void {
    this.particleSystem = new this.THREE.Points(this.geometry, this.shaderMaterial.getMaterial());
  }
  
  getParticleSystem(): any {
    return this.particleSystem;
  }
  
  getParticles(): any[] {
    return this.particles;
  }
  
  updateParticles(particles: any[]): void {
    this.particles = particles;
    const positions = this.geometry.attributes.position.array;
    
    for (let i = 0; i < particles.length; i++) {
      const i3 = i * 3;
      positions[i3] = particles[i].position.x;
      positions[i3 + 1] = particles[i].position.y;
      positions[i3 + 2] = particles[i].position.z;
    }
    
    this.geometry.attributes.position.needsUpdate = true;
  }
  
  updateUniforms(uniforms: Record<string, any>): void {
    this.shaderMaterial.updateUniforms(uniforms);
  }
  
  updateTime(time: number): void {
    this.shaderMaterial.updateUniforms({ time });
  }
}