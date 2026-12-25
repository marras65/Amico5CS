'use strict';

const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('__AMICO5_DESKTOP__', {
  isDesktop: true,
  platform: process.platform,
  version: '0.9.00'
});
