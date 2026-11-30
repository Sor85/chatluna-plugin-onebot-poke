// 宿主 @chatluna/ui-client、@chatluna/ui-schema-form 以源码导出并导入 locales/*.yml，由宿主 Vite 插件在构建时解析。
declare module '*.yml' {
  const messages: Readonly<Record<string, unknown>>
  export default messages
}
