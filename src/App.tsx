import {lazy,Suspense,useEffect,useState} from 'react';
import {Navigate,Route,Routes,useLocation,useParams} from 'react-router-dom';
import {AnimatePresence,MotionConfig,motion} from 'framer-motion';
import AmbientBackground from './components/layout/AmbientBackground';
import Footer from './components/layout/Footer';
import HenryFloat from './components/layout/HenryFloat';
import TopBar from './components/layout/TopBar';
import {site} from './content/site';
import Intro from './features/intro/Intro';
import PathMap from './features/journey/PathMap';
import AnswerCall from './features/lessons/AnswerCall';
import PromptWall from './features/lessons/PromptWall';
import TooManyBoxes from './features/lessons/TooManyBoxes';
import GraphOrLlm from './features/lessons/GraphOrLlm';
import ApiDown from './features/lessons/ApiDown';
import MeetHenry from './features/lessons/MeetHenry';
import Application from './features/application/Application';
import Redesign from './features/redesign/Redesign';
import RedesignFull from './features/redesign/RedesignFull';

const FlowStudio=lazy(()=>import('./features/flow-studio/FlowStudio'));
const Orb=lazy(()=>import('./features/orb/Orb'));

const lessons=[AnswerCall,PromptWall,TooManyBoxes,GraphOrLlm,ApiDown,MeetHenry];

// where each route sits along the story, so transitions slide the right way.
function order(path:string){
  if(path==='/')return 0;
  if(path==='/journey')return 1;
  const m=path.match(/^\/lesson\/(\d)$/);if(m)return 1+Number(m[1]);
  return({'/flow-studio':8,'/orb':9,'/application':10,'/redesign':11,'/redesign/full':12} as Record<string,number>)[path]??0;
}

function Lesson(){
  const {n}=useParams();
  const Comp=lessons[Number(n)-1];
  return Comp?<Comp/>:<Navigate to="/journey" replace/>;
}
function LegacyStage(){const {n}=useParams();return <Navigate to={`/lesson/${n}`} replace/>}

const Loading=()=><div className="loading" role="status">{site.loading}</div>;

export default function App(){
  const location=useLocation();
  const [prev,setPrev]=useState(location.pathname);
  const [dir,setDir]=useState(1);
  if(location.pathname!==prev){setDir(order(location.pathname)>=order(prev)?1:-1);setPrev(location.pathname)}
  useEffect(()=>{window.scrollTo(0,0)},[location.pathname]);
  return <MotionConfig reducedMotion="user">
    <div className="app-shell">
      <AmbientBackground/>
      <TopBar/>
      <div className="page-wrap">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div key={location.pathname} custom={dir} variants={{enter:(d:number)=>({opacity:0,x:d*48}),center:{opacity:1,x:0},exit:(d:number)=>({opacity:0,x:d*-48})}} initial="enter" animate="center" exit="exit" transition={{duration:.24,ease:'easeOut'}}>
            <Routes location={location}>
              <Route path="/" element={<Intro/>}/>
              <Route path="/journey" element={<PathMap/>}/>
              <Route path="/lesson/:n" element={<Lesson/>}/>
              <Route path="/stage/:n" element={<LegacyStage/>}/>
              <Route path="/flow-studio" element={<Suspense fallback={<Loading/>}><FlowStudio/></Suspense>}/>
              <Route path="/orb" element={<Suspense fallback={<Loading/>}><Orb/></Suspense>}/>
              <Route path="/application" element={<Application/>}/>
              <Route path="/redesign" element={<Redesign/>}/>
              <Route path="/redesign/full" element={<RedesignFull/>}/>
              <Route path="/job" element={<Navigate to="/application" replace/>}/>
              <Route path="/me" element={<Navigate to="/application" replace/>}/>
              <Route path="*" element={<Intro/>}/>
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer/>
      <HenryFloat/>
    </div>
  </MotionConfig>;
}
