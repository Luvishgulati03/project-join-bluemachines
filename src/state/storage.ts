export const PROGRESS_KEY='bm-path-v2';
export const SEEN_KEY='bm-path-seen-v2';
// every localStorage access goes through here, wrapped, because private mode and blocked storage throw.
export function readJson<T>(key:string,fallback:T):T{
  try{const raw=window.localStorage.getItem(key);return raw?JSON.parse(raw) as T:fallback}catch{return fallback}
}
export function writeJson(key:string,value:unknown){
  try{window.localStorage.setItem(key,JSON.stringify(value))}catch{/* storage unavailable, progress just wont persist */}
}
export function removeKey(key:string){
  try{window.localStorage.removeItem(key)}catch{/* ignore */}
}
