# pkgstat

npm 包分析 CLI 工具 - 分析包大小、依赖树、下载量

## 安装

```bash
npm install -g @mazhu/pkgstat
```

## 使用

### 分析包

```bash
pkgstat analyze lodash
```

完整分析一个包的大小、下载量、基本信息。

### 查看大小

```bash
pkgstat size axios
pkgstat size react@18.2.0
```

查看包的 minified 和 gzipped 大小。

### 查看依赖树

```bash
pkgstat deps webpack
pkgstat deps webpack --depth 3
```

查看包的依赖结构。

### 下载量统计

```bash
pkgstat downloads vue
```

查看包的下载量统计。

### 对比两个包

```bash
pkgstat compare react vue
pkgstat compare lodash underscore
```

对比两个包的大小和下载量。

## API

使用 Bundlephobia API 和 npm Registry API 获取数据。

## License

MIT
