import base from './electron-builder.mjs';
export default {...base, appId:'com.cartoonstudio.app', productName:'Cartoon Studio', directories:{...base.directories,output:'dist-installer/cartoon-studio'}, extraMetadata:{main:'desktop/main-good-side.mjs',productName:'Cartoon Studio'}, win:{...base.win,artifactName:'Cartoon Studio Setup ${version}.${ext}'}};
