# Three.js粒子效果SDK

一个基于Three.js的混沌星空粒子效果SDK，提供可配置的粒子系统，支持三体运动模拟和鼠标交互。

## 特性

- 🌟 **彩色透明三角形粒子** - 每个粒子都有独特的颜色和透明度
- 🌌 **三体运动模拟** - 基于万有引力定律的粒子间相互吸引
- 🖱️ **鼠标交互** - 鼠标移动产生排斥力，形成空洞效果
- ⚙️ **高度可配置** - 支持多种参数调整和预设配置
- 🎯 **性能优化** - 使用WebGL渲染，支持大量粒子
- 📱 **响应式设计** - 自动适应容器大小变化

## 安装

确保项目中已安装Three.js：

```bash
npm install three
```

## 快速开始

### 基本用法

```javascript
import { createParticleSystem } from './lib/particle-sdk';

// 获取容器元素
const container = document.getElementById('particle-container');

// 创建粒子系统
const particleSystem = await createParticleSystem(container);
```

### 使用预设配置

```javascript
import { createParticleSystem, presets } from './lib/particle-sdk';

const container = document.getElementById('particle-container');

// 使用星空夜晚预设
const particleSystem = await createParticleSystem(container, presets.starryNight);
```

### 自定义配置

```javascript
import { createParticleSystem } from './lib/particle-sdk';

const container = document.getElementById('particle-container');

const config = {
  particleCount: 300,      // 粒子数量
  particleSize: 0.8,       // 粒子大小
  particleOpacity: 0.7,    // 粒子透明度
  saturation: 0.9,         // 颜色饱和度
  lightness: 0.6,          // 颜色亮度
  gravityStrength: 0.002,  // 引力强度
  mouseRepelStrength: 0.2, // 鼠标排斥力强度
  cameraRotationSpeed: 0.0002, // 相机旋转速度
  enableCameraRotation: true // 启用相机旋转
};

const particleSystem = await createParticleSystem(container, config);
```

## API文档

### ParticleSystem类

#### 构造函数
```typescript
new ParticleSystem(options: ParticleSystemOptions)
```

#### 方法

- `startAnimation()` - 开始动画
- `stopAnimation()` - 停止动画
- `updateConfig(config: Partial<ParticleConfig>)` - 更新配置
- `destroy()` - 销毁实例，清理资源

### 配置选项 (ParticleConfig)

| 参数 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| particleCount | number | 500 | 粒子数量 |
| particleSize | number | 0.5 | 粒子大小 |
| particleOpacity | number | 0.8 | 粒子透明度 |
| saturation | number | 0.8 | 颜色饱和度 |
| lightness | number | 0.7 | 颜色亮度 |
| gravityStrength | number | 0.001 | 引力强度 |
| mouseRepelStrength | number | 0.1 | 鼠标排斥力强度 |
| mouseRepelRadius | number | 20 | 鼠标排斥范围 |
| boundarySize | number | 60 | 边界大小 |
| cameraRotationSpeed | number | 0.0001 | 相机旋转速度 |
| enableCameraRotation | boolean | true | 启用相机旋转 |
| backgroundColor | string | '#000011' | 背景颜色 |

### 预设配置 (presets)

- `starryNight` - 星空夜晚效果
- `chaos` - 混沌效果
- `soft` - 柔和效果

## 在Astro项目中使用

### 在.astro文件中使用

```astro
---
import { createParticleSystem } from '../lib/particle-sdk';
---

<div id="particle-container" class="particle-canvas"></div>

<script>
  document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('particle-container');
    const particleSystem = await createParticleSystem(container);
  });
</script>

<style>
  .particle-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
  }
</style>
```

## 示例

### 示例1：首页背景效果

```astro
---
import { createParticleSystem, presets } from '../lib/particle-sdk';
---

<div id="threeContainer" class="three-container"></div>

<script>
  document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('threeContainer');
    const particleSystem = await createParticleSystem(container, presets.starryNight);
  });
</script>

<style>
  .three-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    background: linear-gradient(45deg, #000011, #000055);
  }
</style>
```

### 示例2：动态配置更新

```javascript
// 动态调整粒子数量
particleSystem.updateConfig({
  particleCount: 800,
  particleOpacity: 0.9
});

// 切换预设
particleSystem.updateConfig(presets.chaos);
```

## 性能优化建议

1. **粒子数量** - 根据设备性能调整粒子数量（建议200-800）
2. **透明度** - 降低透明度可以提高性能
3. **动画速度** - 适当降低动画速度可以减少CPU使用
4. **容器大小** - 避免在过大的容器中使用

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 许可证

MIT License