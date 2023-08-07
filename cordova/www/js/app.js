var $ = Dom7;
// console.log(window)
// window.plugins.OneSignal.setAppId("f67af313-1f47-4c3a-ada9-c00b4a7db92c");

var device = Framework7.getDevice();
// window.host = 'http://127.0.0.1:8000';
// window.api_url = 'http://127.0.0.1:8000/api/mobile/';
// window.api_url = 'http://192.168.1.5:8000/api/mobile/';
window.host = 'https://13.212.185.30:8888';
window.api_url = 'https://13.212.185.30:8888/api/mobile/';
var app = new Framework7({
  name: 'BACH Multi Infrastrukturs', // App name
  theme: 'auto', // Automatic theme detection
  colors: {
    primary: '#007aff',
  },

  el: '#app', // App root element

  // App store
  // store: store,
  // App routes
  routes: routes,
  // Input settings
  input: {
    scrollIntoViewOnFocus: device.cordova,
    scrollIntoViewCentered: device.cordova,
  },
  // Cordova Statusbar settings
  statusbar: {
    iosOverlaysWebView: true,
    androidOverlaysWebView: false,
  },
  on: {
    init: function () {
      var f7 = this;
      if (f7.device.cordova) {
        // Init cordova APIs (see cordova-app.js)
        cordovaApp.init(f7);
      }
    },
  },
});


// Login Screen Demo
$('#my-login-screen .login-button').on('click', function () {
  var username = $('#my-login-screen [name="username"]').val();
  var password = $('#my-login-screen [name="password"]').val();
  console.log(app)
  // hit request Framework7
  // fetch
  fetch(api_url+'login', {
    method: 'POST',
    body: JSON.stringify({
      username: username,
      password: password,
      player_id: localStorage.getItem('playerId')
    }),
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'

    }
  }).then(function (response) { return response.json(); }).then(function (data) {
    app.loginScreen.close('#my-login-screen');
    localStorage.setItem('session', JSON.stringify(data.data));
    app.views.main.router.navigate('/home/', {reloadCurrent: true, ignoreCache: true,});
    location.reload()
  })
});

// Logout 
$('#logout').on('click', function () {
  // localStorage.removeItem('session');
  // remove all localStorage
  localStorage.clear();
  location.reload();
});