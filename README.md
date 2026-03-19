# 神谕台 Demo

这是一个零依赖的MVP，用来展示“神谕台”作为 OpenClaw 项目的最小可用系统。
这版原型的重点不是概念页，而是把 `OpenClaw Gateway -> 远程触达 -> 持续记忆 -> 叙事世界` 的产品路径直接做出来。

## 打开方式

最省事的方式是直接运行：

[start-demo.ps1](D:/ZengW/Desktop/Claw/oracle-demo/start-demo.ps1)

它会启动本地静态服务，并自动打开浏览器到 Demo 页面。

也可以直接打开 [index.html](D:/ZengW/Desktop/Claw/oracle-demo/index.html)。

如果浏览器限制本地脚本，也可以在目录下启动一个简单静态服务：

```powershell
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000/oracle-demo/
```

## 功能

1. OpenClaw 先作为长期在线的 Gateway 进入产品
2. 神谕台先接管一晚上的说书人职责
3. 再把世界状态延长到一周现实剧本
4. 最后扩展为一个人的人生主线导演

## 这个 MVP 展示什么

- 一晚上的 AI 说书人
- 一周现实剧本引擎
- 一个人生主线导演
- 持续记忆、远程触达、设备联动、长期在线
- OpenClaw 在产品中的明确角色：Gateway、记忆层、动作队列、产物输出

