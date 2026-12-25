'use strict';
importScripts('telemetry.js');
self.onmessage = ({data}) => {
  try {
    let lastPercent = -1;
    const result = self.makeTelemetry(data, value => {
      const percent = Math.floor(value * 100);
      if (percent > lastPercent) {
        lastPercent = percent;
        self.postMessage({percent});
      }
    });
    self.postMessage(result);
  } catch {
    self.postMessage({failed:true});
  }
};
