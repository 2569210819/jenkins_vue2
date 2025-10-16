import Vue from 'vue'
import Router from 'vue-router'
import HelloWorld from '@/components/HelloWorld.vue'
import PageOne from '@/pages/PageOne.vue'
import PageTwo from '@/pages/PageTwo.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    { path: '/', name: 'home', component: HelloWorld },
    { path: '/page-one', name: 'page-one', component: PageOne },
    { path: '/page-two', name: 'page-two', component: PageTwo }
  ]
})
