/// <reference types="vite/client" />
declare module "*.module.less" {
  const styles: { [key: string]: string };
  export default styles;
}