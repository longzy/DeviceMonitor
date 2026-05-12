# 编码标准与模式

## 编码标准
- **严格的 TypeScript:** 禁止使用 `any` 类型。必须为所有的 props、state 和数据模型定义完整的 `interface` 或 `type`。
- **纯函数与不可变性:** 在更新状态时，优先使用纯函数和不可变的数据结构。
- **整洁的代码:** 使用具有描述性的变量名。在复杂的逻辑块上方添加 JSDoc 注释。
- **错误处理:** 实现健壮的错误处理机制，包括加载状态展示和错误边界 (Error Boundaries)。

## 命名规范
- **文件/目录:** 
  - 组件: `PascalCase.tsx` (如 `TrendChart.tsx`)
  - 页面: `PascalCasePage.tsx` (如 `DeviceMonitorPage.tsx`)
  - Stores/服务/工具类: `kebab-case.ts` (如 `device-websocket.service.ts`, `auth.store.ts`)
- **接口/类型 (Interfaces/Types):** 使用 PascalCase，尽量不使用 `I` 前缀 (例如使用 `DeviceData` 而不是 `IDeviceData`)。
- **变量/函数:** 使用 camelCase (小驼峰命名法)。

## 测试规则
- 确保核心的状态逻辑和工具函数被设计为易于测试的代码 (纯函数，依赖注入)。

## 示例模式

**Store 模式:**
```typescript
import { create } from 'zustand';

interface FeatureState {
  data: any[];
  isLoading: boolean;
  fetchData: () => Promise<void>;
}

export const useFeatureStore = create<FeatureState>((set) => ({
  data: [],
  isLoading: false,
  fetchData: async () => {
    set({ isLoading: true });
    // const result = await FeatureService.get();
    set({ data: /* result */[], isLoading: false });
  }
}));
```

**Tailwind 组件模式:**
```tsx
import { cn } from '@/src/shared/utils/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-md transition-colors',
        variant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300',
        className
      )}
      {...props}
    />
  );
};
```
