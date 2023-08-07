var routes = [
  {
    path: '/',
    url: './index.html',
  },
  {
    path: '/home/',
    beforeEnter: function ({ resolve, reject }) {
      var router = this;
      var app = router.app;
      const user = localStorage.getItem('session');
      if (user) {
        console.log('logged_in')
        resolve();
      } else {
        // don't allow to visit this page for unauthenticated users
        console.log('not_logged_in')
        reject()
        app.loginScreen.open('#my-login-screen');
      }
    },
    componentUrl: './pages/home.html',
  },
  {
    path: '/projects/',
    componentUrl: './pages/projects.html',
  },
  {
    path: '/task/',
    componentUrl: './pages/task.html',
  },
  {
    path: '/task/:id/',
    componentUrl: './pages/task-detail.html',
  },
  {
    path: '/notification/',
    componentUrl: './pages/notification.html',
  },
  // {
  //   path: '/dynamic-route/blog/:blogId/post/:postId/',
  //   componentUrl: './pages/dynamic-route.html',
  //   options: {
  //     transition: 'f7-parallax',
  //   },
  // },
  // Default route (404 page). MUST BE THE LAST
  {
    path: '(.*)',
    url: './pages/404.html',
  },
];