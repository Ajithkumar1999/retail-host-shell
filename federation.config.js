import { withNativeFederation } from '@angular-architects/native-federation/config';

export default withNativeFederation({
  remotes: {
    'mf-orders': 'http://localhost:4201/remoteEntry.js',
    'mf-payments': 'http://localhost:4202/remoteEntry.js'
  },

  shared: {
    '@angular/core': { singleton: true, strictVersion: true },
    '@angular/common': { singleton: true, strictVersion: true },
    '@angular/router': { singleton: true, strictVersion: true }
  }
});
