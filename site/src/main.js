import './style.css';
import './redesign.css';
import {mountPortfolio} from './portfolio-view.js';
import {mountHome} from './homepage.js';
const base=import.meta.env.BASE_URL;
const route=location.pathname.slice(base.length).replace(/^\/+|\/+$/g,'').split('/');
const query=new URL(location.href).searchParams;
if(route[0]==='projects'||query.has('project')||query.has('portfolio')){
  mountPortfolio({id:query.get('project')||(route[1]?decodeURIComponent(route[1]):null),base});
}else mountHome(base);
