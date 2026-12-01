import {Link} from 'react-router-dom';
import {redesignCopy as c} from '../../content/redesign';
import HomepageMock from './mock/HomepageMock';

export default function RedesignFull(){
  return <main className="redesign-full">
    <Link className="back-link" to="/redesign">{c.backToNotes}</Link>
    <HomepageMock full/>
  </main>;
}
