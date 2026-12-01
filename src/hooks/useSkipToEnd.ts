import {useCallback} from 'react';
import {useNavigate} from 'react-router-dom';
import {useProgress} from '../state/useProgress';

export function useSkipToEnd(){
  const {skipToEnd}=useProgress(),navigate=useNavigate();
  return useCallback(()=>{skipToEnd();navigate('/flow-studio')},[skipToEnd,navigate]);
}
