const { defineConfig } = require('@vue/cli-service')

/**
 * 改进说明：
 * - publicPath: '/' 适合部署到服务器根路径；如果要以相对路径打开 index.html，可改为 './'
 * - outputDir: 'dist'（默认），显式声明便于阅读
 * - assetsDir: 将静态资源放到 dist/static 下
 * - productionSourceMap: false 生产禁用 sourcemap，减小包体并避免泄露源码
 * - devServer.historyApiFallback: 开发环境支持 history 模式回退
 * - proxy: 提供一个示例代理（可按需修改或删除）
 */

module.exports = defineConfig({
  publicPath: '/',
  outputDir: 'dist',
  assetsDir: 'static',
  indexPath: 'index.html',
  filenameHashing: true,
  productionSourceMap: false,
  transpileDependencies: true,
  lintOnSave: false,

  devServer: {
    // 在开发时启用 history 模式回退，方便前端路由调试
    historyApiFallback: true,
    // 可按需修改端口或开启浏览器
    port: 8080,
    open: false,
    // 示例：将 /api 请求代理到后端（修改 target 为你的后端地址或删除此段）
    proxy: {
      '^/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        pathRewrite: { '^/api': '/api' }
      }
    }
  },

  configureWebpack: config => {
    if (process.env.NODE_ENV === 'production') {
      // 生产环境下的构建优化（拆包）
      config.optimization = {
        splitChunks: {
          chunks: 'all',
          maxInitialRequests: Infinity,
          minSize: 20000,
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name(module) {
                // 获取包名，例如 node_modules/packageName/...
                const match = module.context && module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)
                if (match) {
                  return `npm.${match[1].replace('@', '')}`
                }
                return 'npm.unknown'
              }
            }
          }
        }
      }
    }
  }
})

