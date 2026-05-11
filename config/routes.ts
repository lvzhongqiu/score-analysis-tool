export default [
  { path: '/', redirect: '/index', layout: false },
  {
    path: '/index',
    component: '@/pages/Index',
  },

  { path: '/*', component: '404' },
];
