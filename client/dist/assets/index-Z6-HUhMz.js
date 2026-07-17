var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,a)=>(a=n==null?{}:e(i(n)),c(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function te(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function T(e,t){return te(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function D(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ie(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ae(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ae(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+D(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),ae(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=T(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+D(a,u),c+=ae(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+D(a,u++),c+=ae(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ae(ie(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function oe(e,t,n){if(e==null)return e;var r=[],i=0;return ae(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function se(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var O=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},k={map:oe,forEach:function(e,t,n){oe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return oe(e,function(){t++}),t},toArray:function(e){return oe(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=k,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return te(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return te(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:se}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,O)}catch(e){O(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.7`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,E());else{var t=n(l);t!==null&&D(x,t.startTime-e)}}var S=!1,C=-1,w=5,ee=-1;function te(){return g?!0:!(e.unstable_now()-ee<w)}function T(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&D(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():S=!1}}}var E;if(typeof y==`function`)E=function(){y(T)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=T,E=function(){re.postMessage(null)}}else E=function(){_(T,0)};function D(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,D(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,E()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),h=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),te=Symbol.for(`react.suspense_list`),T=Symbol.for(`react.memo`),E=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.memo_cache_sentinel`),D=Symbol.iterator;function ie(e){return typeof e!=`object`||!e?null:(e=D&&e[D]||e[`@@iterator`],typeof e==`function`?e:null)}var ae=Symbol.for(`react.client.reference`);function oe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ae?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ee:return`Suspense`;case te:return`SuspenseList`;case ne:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case T:return t=e.displayName||null,t===null?oe(e.type)||`Memo`:t;case E:t=e._payload,e=e._init;try{return oe(e(t))}catch{}}return null}var se=Array.isArray,O=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},le=[],ue=-1;function de(e){return{current:e}}function fe(e){0>ue||(e.current=le[ue],le[ue]=null,ue--)}function A(e,t){ue++,le[ue]=e.current,e.current=t}var pe=de(null),me=de(null),he=de(null),ge=de(null);function _e(e,t){switch(A(he,t),A(me,e),A(pe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}fe(pe),A(pe,e)}function ve(){fe(pe),fe(me),fe(he)}function ye(e){e.memoizedState!==null&&A(ge,e);var t=pe.current,n=Hd(t,e.type);t!==n&&(A(me,e),A(pe,n))}function be(e){me.current===e&&(fe(pe),fe(me)),ge.current===e&&(fe(ge),Qf._currentValue=ce)}var xe,Se;function Ce(e){if(xe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);xe=t&&t[1]||``,Se=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+xe+e+Se}var we=!1;function Te(e,t){if(!e||we)return``;we=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{we=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ce(n):``}function Ee(e,t){switch(e.tag){case 26:case 27:case 5:return Ce(e.type);case 16:return Ce(`Lazy`);case 13:return e.child!==t&&t!==null?Ce(`Suspense Fallback`):Ce(`Suspense`);case 19:return Ce(`SuspenseList`);case 0:case 15:return Te(e.type,!1);case 11:return Te(e.type.render,!1);case 1:return Te(e.type,!0);case 31:return Ce(`Activity`);default:return``}}function De(e){try{var t=``,n=null;do t+=Ee(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Oe=Object.prototype.hasOwnProperty,ke=t.unstable_scheduleCallback,Ae=t.unstable_cancelCallback,je=t.unstable_shouldYield,Me=t.unstable_requestPaint,Ne=t.unstable_now,Pe=t.unstable_getCurrentPriorityLevel,Fe=t.unstable_ImmediatePriority,Ie=t.unstable_UserBlockingPriority,Le=t.unstable_NormalPriority,Re=t.unstable_LowPriority,ze=t.unstable_IdlePriority,Be=t.log,Ve=t.unstable_setDisableYieldValue,He=null,Ue=null;function We(e){if(typeof Be==`function`&&Ve(e),Ue&&typeof Ue.setStrictMode==`function`)try{Ue.setStrictMode(He,e)}catch{}}var Ge=Math.clz32?Math.clz32:Je,Ke=Math.log,qe=Math.LN2;function Je(e){return e>>>=0,e===0?32:31-(Ke(e)/qe|0)|0}var Ye=256,Xe=262144,Ze=4194304;function Qe(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $e(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Qe(n))):i=Qe(o):i=Qe(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Qe(n))):i=Qe(o)):i=Qe(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function et(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function tt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nt(){var e=Ze;return Ze<<=1,!(Ze&62914560)&&(Ze=4194304),e}function j(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function rt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function it(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ge(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&at(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function at(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ge(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ot(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ge(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function st(e,t){var n=t&-t;return n=n&42?1:ct(n),(n&(e.suspendedLanes|t))===0?n:0}function ct(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ut(){var e=k.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function dt(e,t){var n=k.p;try{return k.p=e,t()}finally{k.p=n}}var ft=Math.random().toString(36).slice(2),pt=`__reactFiber$`+ft,mt=`__reactProps$`+ft,ht=`__reactContainer$`+ft,gt=`__reactEvents$`+ft,_t=`__reactListeners$`+ft,vt=`__reactHandles$`+ft,yt=`__reactResources$`+ft,bt=`__reactMarker$`+ft;function xt(e){delete e[pt],delete e[mt],delete e[gt],delete e[_t],delete e[vt]}function St(e){var t=e[pt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ht]||n[pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[pt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Ct(e){if(e=e[pt]||e[ht]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function M(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function wt(e){var t=e[yt];return t||=e[yt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Tt(e){e[bt]=!0}var Et=new Set,Dt={};function Ot(e,t){kt(e,t),kt(e+`Capture`,t)}function kt(e,t){for(Dt[e]=t,e=0;e<t.length;e++)Et.add(t[e])}var At=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),jt={},Mt={};function Nt(e){return Oe.call(Mt,e)?!0:Oe.call(jt,e)?!1:At.test(e)?Mt[e]=!0:(jt[e]=!0,!1)}function Pt(e,t,n){if(Nt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Ft(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function It(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Lt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Rt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function zt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Bt(e){if(!e._valueTracker){var t=Rt(e)?`checked`:`value`;e._valueTracker=zt(e,t,``+e[t])}}function Vt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Rt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Ht(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Ut=/[\n"\\]/g;function N(e){return e.replace(Ut,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Wt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Lt(t)):e.value!==``+Lt(t)&&(e.value=``+Lt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Kt(e,o,Lt(n)):Kt(e,o,Lt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Lt(s):e.removeAttribute(`name`)}function Gt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Bt(e);return}n=n==null?``:``+Lt(n),t=t==null?n:``+Lt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Bt(e)}function Kt(e,t,n){t===`number`&&Ht(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function qt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Lt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Jt(e,t,n){if(t!=null&&(t=``+Lt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Lt(n)}function Yt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(se(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Lt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Bt(e)}function Xt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Zt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Qt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Zt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function $t(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Qt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Qt(e,o,t[o])}function en(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var tn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),nn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function rn(e){return nn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function an(){}var on=null;function sn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var cn=null,ln=null;function un(e){var t=Ct(e);if(t&&(e=t.stateNode)){var n=e[mt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Wt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+N(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[mt]||null;if(!a)throw Error(i(90));Wt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Vt(r)}break a;case`textarea`:Jt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&qt(e,!!n.multiple,t,!1)}}}var dn=!1;function fn(e,t,n){if(dn)return e(t,n);dn=!0;try{return e(t)}finally{if(dn=!1,(cn!==null||ln!==null)&&(bu(),cn&&(t=cn,e=ln,ln=cn=null,un(t),e)))for(t=0;t<e.length;t++)un(e[t])}}function pn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[mt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var mn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),hn=!1;if(mn)try{var gn={};Object.defineProperty(gn,"passive",{get:function(){hn=!0}}),window.addEventListener(`test`,gn,gn),window.removeEventListener(`test`,gn,gn)}catch{hn=!1}var _n=null,vn=null,yn=null;function bn(){if(yn)return yn;var e,t=vn,n=t.length,r,i=`value`in _n?_n.value:_n.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return yn=i.slice(e,1<r?1-r:void 0)}function xn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Sn(){return!0}function Cn(){return!1}function wn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Sn:Cn,this.isPropagationStopped=Cn,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Sn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Sn)},persist:function(){},isPersistent:Sn}),t}var Tn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},En=wn(Tn),Dn=m({},Tn,{view:0,detail:0}),On=wn(Dn),kn,An,jn,Mn=m({},Dn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Un,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==jn&&(jn&&e.type===`mousemove`?(kn=e.screenX-jn.screenX,An=e.screenY-jn.screenY):An=kn=0,jn=e),kn)},movementY:function(e){return`movementY`in e?e.movementY:An}}),Nn=wn(Mn),Pn=wn(m({},Mn,{dataTransfer:0})),Fn=wn(m({},Dn,{relatedTarget:0})),In=wn(m({},Tn,{animationName:0,elapsedTime:0,pseudoElement:0})),Ln=wn(m({},Tn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Rn=wn(m({},Tn,{data:0})),zn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Bn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Vn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Hn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vn[e])?!!t[e]:!1}function Un(){return Hn}var Wn=wn(m({},Dn,{key:function(e){if(e.key){var t=zn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=xn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Bn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Un,charCode:function(e){return e.type===`keypress`?xn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?xn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Gn=wn(m({},Mn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Kn=wn(m({},Dn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Un})),qn=wn(m({},Tn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Jn=wn(m({},Mn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Yn=wn(m({},Tn,{newState:0,oldState:0})),Xn=[9,13,27,32],Zn=mn&&`CompositionEvent`in window,Qn=null;mn&&`documentMode`in document&&(Qn=document.documentMode);var $n=mn&&`TextEvent`in window&&!Qn,er=mn&&(!Zn||Qn&&8<Qn&&11>=Qn),tr=` `,nr=!1;function rr(e,t){switch(e){case`keyup`:return Xn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ir(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ar=!1;function or(e,t){switch(e){case`compositionend`:return ir(t);case`keypress`:return t.which===32?(nr=!0,tr):null;case`textInput`:return e=t.data,e===tr&&nr?null:e;default:return null}}function sr(e,t){if(ar)return e===`compositionend`||!Zn&&rr(e,t)?(e=bn(),yn=vn=_n=null,ar=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return er&&t.locale!==`ko`?null:t.data;default:return null}}var cr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function P(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!cr[e.type]:t===`textarea`}function F(e,t,n,r){cn?ln?ln.push(r):ln=[r]:cn=r,t=Ed(t,`onChange`),0<t.length&&(n=new En(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var lr=null,ur=null;function dr(e){yd(e,0)}function fr(e){if(Vt(M(e)))return e}function pr(e,t){if(e===`change`)return t}var mr=!1;if(mn){var hr;if(mn){var gr=`oninput`in document;if(!gr){var _r=document.createElement(`div`);_r.setAttribute(`oninput`,`return;`),gr=typeof _r.oninput==`function`}hr=gr}else hr=!1;mr=hr&&(!document.documentMode||9<document.documentMode)}function vr(){lr&&(lr.detachEvent(`onpropertychange`,yr),ur=lr=null)}function yr(e){if(e.propertyName===`value`&&fr(ur)){var t=[];F(t,ur,e,sn(e)),fn(dr,t)}}function I(e,t,n){e===`focusin`?(vr(),lr=t,ur=n,lr.attachEvent(`onpropertychange`,yr)):e===`focusout`&&vr()}function br(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return fr(ur)}function xr(e,t){if(e===`click`)return fr(t)}function Sr(e,t){if(e===`input`||e===`change`)return fr(t)}function Cr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var wr=typeof Object.is==`function`?Object.is:Cr;function Tr(e,t){if(wr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Oe.call(t,i)||!wr(e[i],t[i]))return!1}return!0}function Er(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dr(e,t){var n=Er(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Er(n)}}function Or(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Or(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function kr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ht(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ht(e.document)}return t}function Ar(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var jr=mn&&`documentMode`in document&&11>=document.documentMode,Mr=null,Nr=null,Pr=null,Fr=!1;function Ir(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fr||Mr==null||Mr!==Ht(r)||(r=Mr,`selectionStart`in r&&Ar(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Pr&&Tr(Pr,r)||(Pr=r,r=Ed(Nr,`onSelect`),0<r.length&&(t=new En(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Mr)))}function Lr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Rr={animationend:Lr(`Animation`,`AnimationEnd`),animationiteration:Lr(`Animation`,`AnimationIteration`),animationstart:Lr(`Animation`,`AnimationStart`),transitionrun:Lr(`Transition`,`TransitionRun`),transitionstart:Lr(`Transition`,`TransitionStart`),transitioncancel:Lr(`Transition`,`TransitionCancel`),transitionend:Lr(`Transition`,`TransitionEnd`)},zr={},Br={};mn&&(Br=document.createElement(`div`).style,`AnimationEvent`in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),`TransitionEvent`in window||delete Rr.transitionend.transition);function Vr(e){if(zr[e])return zr[e];if(!Rr[e])return e;var t=Rr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Br)return zr[e]=t[n];return e}var Hr=Vr(`animationend`),Ur=Vr(`animationiteration`),Wr=Vr(`animationstart`),Gr=Vr(`transitionrun`),Kr=Vr(`transitionstart`),qr=Vr(`transitioncancel`),Jr=Vr(`transitionend`),Yr=new Map,Xr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Xr.push(`scrollEnd`);function Zr(e,t){Yr.set(e,t),Ot(t,[e])}var Qr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},$r=[],ei=0,ti=0;function ni(){for(var e=ei,t=ti=ei=0;t<e;){var n=$r[t];$r[t++]=null;var r=$r[t];$r[t++]=null;var i=$r[t];$r[t++]=null;var a=$r[t];if($r[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&oi(n,i,a)}}function ri(e,t,n,r){$r[ei++]=e,$r[ei++]=t,$r[ei++]=n,$r[ei++]=r,ti|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ii(e,t,n,r){return ri(e,t,n,r),si(e)}function ai(e,t){return ri(e,null,null,t),si(e)}function oi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ge(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function si(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ci={};function li(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(e,t,n,r){return new li(e,t,n,r)}function di(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fi(e,t){var n=e.alternate;return n===null?(n=ui(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function pi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function mi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)di(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,pe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ne:return e=ui(31,n,t,a),e.elementType=ne,e.lanes=o,e;case y:return hi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=ui(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ee:return e=ui(13,n,t,a),e.elementType=ee,e.lanes=o,e;case te:return e=ui(19,n,t,a),e.elementType=te,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case T:s=14;break a;case E:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ui(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function hi(e,t,n,r){return e=ui(7,e,r,t),e.lanes=n,e}function gi(e,t,n){return e=ui(6,e,null,t),e.lanes=n,e}function _i(e){var t=ui(18,null,null,0);return t.stateNode=e,t}function vi(e,t,n){return t=ui(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var yi=new WeakMap;function bi(e,t){if(typeof e==`object`&&e){var n=yi.get(e);return n===void 0?(t={value:e,source:t,stack:De(t)},yi.set(e,t),t):n}return{value:e,source:t,stack:De(t)}}var xi=[],Si=0,Ci=null,wi=0,Ti=[],Ei=0,Di=null,Oi=1,ki=``;function Ai(e,t){xi[Si++]=wi,xi[Si++]=Ci,Ci=e,wi=t}function ji(e,t,n){Ti[Ei++]=Oi,Ti[Ei++]=ki,Ti[Ei++]=Di,Di=e;var r=Oi;e=ki;var i=32-Ge(r)-1;r&=~(1<<i),n+=1;var a=32-Ge(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Oi=1<<32-Ge(t)+i|n<<i|r,ki=a+e}else Oi=1<<a|n<<i|r,ki=e}function Mi(e){e.return!==null&&(Ai(e,1),ji(e,1,0))}function Ni(e){for(;e===Ci;)Ci=xi[--Si],xi[Si]=null,wi=xi[--Si],xi[Si]=null;for(;e===Di;)Di=Ti[--Ei],Ti[Ei]=null,ki=Ti[--Ei],Ti[Ei]=null,Oi=Ti[--Ei],Ti[Ei]=null}function Pi(e,t){Ti[Ei++]=Oi,Ti[Ei++]=ki,Ti[Ei++]=Di,Oi=t.id,ki=t.overflow,Di=e}var L=null,R=null,z=!1,Fi=null,Ii=!1,Li=Error(i(519));function Ri(e){throw Wi(bi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Li}function zi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[pt]=e,t[mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Gt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Yt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=an),t=!0):t=!1,t||Ri(e,!0)}function Bi(e){for(L=e.return;L;)switch(L.tag){case 5:case 31:case 13:Ii=!1;return;case 27:case 3:Ii=!0;return;default:L=L.return}}function Vi(e){if(e!==L)return!1;if(!z)return Bi(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&R&&Ri(e),Bi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=uf(e)}else t===27?(t=R,Zd(e.type)?(e=lf,lf=null,R=e):R=t):R=L?cf(e.stateNode.nextSibling):null;return!0}function Hi(){R=L=null,z=!1}function Ui(){var e=Fi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Fi=null),e}function Wi(e){Fi===null?Fi=[e]:Fi.push(e)}var Gi=de(null),Ki=null,qi=null;function Ji(e,t,n){A(Gi,t._currentValue),t._currentValue=n}function Yi(e){e._currentValue=Gi.current,fe(Gi)}function Xi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Zi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Xi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Xi(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Qi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;wr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ge.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&Zi(t,e,n,r),t.flags|=262144}function $i(e){for(e=e.firstContext;e!==null;){if(!wr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ea(e){Ki=e,qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ta(e){return ra(Ki,e)}function na(e,t){return Ki===null&&ea(e),ra(e,t)}function ra(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},qi===null){if(e===null)throw Error(i(308));qi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else qi=qi.next=t;return n}var ia=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},aa=t.unstable_scheduleCallback,oa=t.unstable_NormalPriority,sa={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ca(){return{controller:new ia,data:new Map,refCount:0}}function la(e){e.refCount--,e.refCount===0&&aa(oa,function(){e.controller.abort()})}var ua=null,da=0,fa=0,pa=null;function ma(e,t){if(ua===null){var n=ua=[];da=0,fa=dd(),pa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return da++,t.then(ha,ha),t}function ha(){if(--da===0&&ua!==null){pa!==null&&(pa.status=`fulfilled`);var e=ua;ua=null,fa=0,pa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ga(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var _a=O.S;O.S=function(e,t){eu=Ne(),typeof t==`object`&&t&&typeof t.then==`function`&&ma(e,t),_a!==null&&_a(e,t)};var va=de(null);function ya(){var e=va.current;return e===null?q.pooledCache:e}function ba(e,t){t===null?A(va,va.current):A(va,t.pool)}function xa(){var e=ya();return e===null?null:{parent:sa._currentValue,pool:e}}var Sa=Error(i(460)),Ca=Error(i(474)),wa=Error(i(542)),Ta={then:function(){}};function Ea(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Da(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(an,an),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ja(e),e;default:if(typeof t.status==`string`)t.then(an,an);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ja(e),e}throw ka=t,Sa}}function Oa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ka=e,Sa):e}}var ka=null;function Aa(){if(ka===null)throw Error(i(459));var e=ka;return ka=null,e}function ja(e){if(e===Sa||e===wa)throw Error(i(483))}var Ma=null,Na=0;function Pa(e){var t=Na;return Na+=1,Ma===null&&(Ma=[]),Da(Ma,e,t)}function Fa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ia(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function La(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=fi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=gi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===E&&Oa(i)===t.type)?(t=a(t,n.props),Fa(t,n),t.return=e,t):(t=mi(n.type,n.key,n.props,null,e.mode,r),Fa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=vi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=hi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=gi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=mi(t.type,t.key,t.props,null,e.mode,n),Fa(n,t),n.return=e,n;case v:return t=vi(t,e.mode,n),t.return=e,t;case E:return t=Oa(t),f(e,t,n)}if(se(t)||ie(t))return t=hi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Pa(t),n);if(t.$$typeof===C)return f(e,na(e,t),n);Ia(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case E:return n=Oa(n),p(e,t,n,r)}if(se(n)||ie(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Pa(n),r);if(n.$$typeof===C)return p(e,t,na(e,n),r);Ia(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case E:return r=Oa(r),m(e,t,n,r,i)}if(se(r)||ie(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Pa(r),i);if(r.$$typeof===C)return m(e,t,n,na(t,r),i);Ia(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&Ai(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&Ai(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&Ai(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&Ai(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&Ai(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&Ai(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===E&&Oa(l)===r.type){n(e,r.sibling),c=a(r,o.props),Fa(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=hi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=mi(o.type,o.key,o.props,null,e.mode,c),Fa(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=vi(o,e.mode,c),c.return=e,e=c}return s(e);case E:return o=Oa(o),b(e,r,o,c)}if(se(o))return h(e,r,o,c);if(ie(o)){if(l=ie(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Pa(o),c);if(o.$$typeof===C)return b(e,r,na(e,o),c);Ia(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=gi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Na=0;var i=b(e,t,n,r);return Ma=null,i}catch(t){if(t===Sa||t===wa)throw t;var a=ui(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ra=La(!0),za=La(!1),Ba=!1;function Va(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ha(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ua(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=si(e),oi(e,null,n),t}return ri(e,r,t,n),si(e)}function Ga(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ot(e,n)}}function Ka(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var qa=!1;function Ja(){if(qa){var e=pa;if(e!==null)throw e}}function Ya(e,t,n,r){qa=!1;var i=e.updateQueue;Ba=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===fa&&(qa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=m({},d,f);break a;case 2:Ba=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Xa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function B(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Xa(n[e],t)}var Za=de(null),Qa=de(0);function $a(e,t){e=Ul,A(Qa,e),A(Za,t),Ul=e|t.baseLanes}function eo(){A(Qa,Ul),A(Za,Za.current)}function to(){Ul=Qa.current,fe(Za),fe(Qa)}var no=de(null),ro=null;function io(e){var t=e.alternate;A(V,V.current&1),A(no,e),ro===null&&(t===null||Za.current!==null||t.memoizedState!==null)&&(ro=e)}function ao(e){A(V,V.current),A(no,e),ro===null&&(ro=e)}function oo(e){e.tag===22?(A(V,V.current),A(no,e),ro===null&&(ro=e)):so(e)}function so(){A(V,V.current),A(no,no.current)}function co(e){fe(no),ro===e&&(ro=null),fe(V)}var V=de(0);function lo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var uo=0,H=null,U=null,fo=null,W=!1,po=!1,mo=!1,ho=0,go=0,_o=null,vo=0;function yo(){throw Error(i(321))}function bo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wr(e[n],t[n]))return!1;return!0}function xo(e,t,n,r,i,a){return uo=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?Rs:zs,mo=!1,a=n(r,i),mo=!1,po&&(a=Co(t,n,r,i)),So(e),a}function So(e){O.H=Ls;var t=U!==null&&U.next!==null;if(uo=0,fo=U=H=null,W=!1,go=0,_o=null,t)throw Error(i(300));e===null||nc||(e=e.dependencies,e!==null&&$i(e)&&(nc=!0))}function Co(e,t,n,r){H=e;var a=0;do{if(po&&(_o=null),go=0,po=!1,25<=a)throw Error(i(301));if(a+=1,fo=U=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}O.H=Bs,o=t(n,r)}while(po);return o}function wo(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?jo(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function To(){var e=ho!==0;return ho=0,e}function Eo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Do(e){if(W){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}W=!1}uo=0,fo=U=H=null,po=!1,go=ho=0,_o=null}function Oo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fo===null?H.memoizedState=fo=e:fo=fo.next=e,fo}function ko(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=fo===null?H.memoizedState:fo.next;if(t!==null)fo=t,U=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},fo===null?H.memoizedState=fo=e:fo=fo.next=e}return fo}function Ao(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(e){var t=go;return go+=1,_o===null&&(_o=[]),e=Da(_o,e,t),t=H,(fo===null?t.memoizedState:fo.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?Rs:zs),e}function Mo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return jo(e);if(e.$$typeof===C)return ta(e)}throw Error(i(438,String(e)))}function No(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Ao(),H.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function Po(e,t){return typeof t==`function`?t(e):t}function Fo(e){return Io(ko(),U,e)}function Io(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(uo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===fa&&(d=!0);else if((uo&p)===p){u=u.next,p===fa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,Gl|=p;f=u.action,mo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!wr(o,e.memoizedState)&&(nc=!0,d&&(n=pa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Lo(e){var t=ko(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);wr(o,t.memoizedState)||(nc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ro(e,t,n){var r=H,a=ko(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!wr((U||a).memoizedState,n);if(s&&(a.memoizedState=n,nc=!0),a=a.queue,ls(Vo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||fo!==null&&fo.memoizedState.tag&1){if(r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,a,n,t),null),q===null)throw Error(i(349));o||uo&127||zo(r,t,n)}return n}function zo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t=Ao(),H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bo(e,t,n,r){t.value=n,t.getSnapshot=r,Ho(t)&&Uo(e)}function Vo(e,t,n){return n(function(){Ho(t)&&Uo(e)})}function Ho(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wr(e,n)}catch{return!0}}function Uo(e){var t=ai(e,2);t!==null&&hu(t,e,2)}function Wo(e){var t=Oo();if(typeof e==`function`){var n=e;if(e=n(),mo){We(!0);try{n()}finally{We(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:e},t}function Go(e,t,n,r){return e.baseState=n,Io(e,U,typeof r==`function`?r:Po)}function Ko(e,t,n,r,a){if(Ps(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};O.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,qo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function qo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),Jo(e,t,s)}catch(n){Xo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),Jo(e,t,a)}catch(n){Xo(e,t,n)}}function Jo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Yo(e,t,n)},function(n){return Xo(e,t,n)}):Yo(e,t,n)}function Yo(e,t,n){t.status=`fulfilled`,t.value=n,Zo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,qo(e,n)))}function Xo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Zo(t),t=t.next;while(t!==r)}e.action=null}function Zo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qo(e,t){return t}function $o(e,t){if(z){var n=q.formState;if(n!==null){a:{var r=H;if(z){if(R){b:{for(var i=R,a=Ii;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=cf(i.nextSibling),r=i.data===`F!`;break a}}Ri(r)}r=!1}r&&(t=n[0])}}return n=Oo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qo,lastRenderedState:t},n.queue=r,n=js.bind(null,H,r),r.dispatch=n,r=Wo(!1),a=Ns.bind(null,H,!1,r.queue),r=Oo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ko.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function es(e){return ts(ko(),U,e)}function ts(e,t,n){if(t=Io(e,t,Qo)[0],e=Fo(Po)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=jo(t)}catch(e){throw e===Sa?wa:e}else r=t;t=ko();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,is(9,{destroy:void 0},ns.bind(null,i,n),null)),[r,a,e]}function ns(e,t){e.action=t}function rs(e){var t=ko(),n=U;if(n!==null)return ts(t,n,e);ko(),t=t.memoizedState,n=ko();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function is(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=H.updateQueue,t===null&&(t=Ao(),H.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function as(){return ko().memoizedState}function os(e,t,n,r){var i=Oo();H.flags|=e,i.memoizedState=is(1|t,{destroy:void 0},n,r===void 0?null:r)}function ss(e,t,n,r){var i=ko();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&bo(r,U.memoizedState.deps)?i.memoizedState=is(t,a,n,r):(H.flags|=e,i.memoizedState=is(1|t,a,n,r))}function cs(e,t){os(8390656,8,e,t)}function ls(e,t){ss(2048,8,e,t)}function us(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=Ao(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ds(e){var t=ko().memoizedState;return us({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function fs(e,t){return ss(4,2,e,t)}function ps(e,t){return ss(4,4,e,t)}function ms(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hs(e,t,n){n=n==null?null:n.concat([e]),ss(4,4,ms.bind(null,t,e),n)}function gs(){}function _s(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&bo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vs(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&bo(t,r[1]))return r[0];if(r=e(),mo){We(!0);try{e()}finally{We(!1)}}return n.memoizedState=[r,t],r}function ys(e,t,n){return n===void 0||uo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),H.lanes|=e,Gl|=e,n)}function bs(e,t,n,r){return wr(n,t)?n:Za.current===null?!(uo&42)||uo&1073741824&&!(Y&261930)?(nc=!0,e.memoizedState=n):(e=mu(),H.lanes|=e,Gl|=e,t):(e=ys(e,n,r),wr(e,t)||(nc=!0),e)}function xs(e,t,n,r,i){var a=k.p;k.p=a!==0&&8>a?a:8;var o=O.T,s={};O.T=s,Ns(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ms(e,t,ga(c,r),pu(e)):Ms(e,t,r,pu(e))}catch(n){Ms(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{k.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function Ss(){}function Cs(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ws(e).queue;xs(e,a,t,ce,n===null?Ss:function(){return Ts(e),n(r)})}function ws(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ts(e){var t=ws(e);t.next===null&&(t=e.alternate.memoizedState),Ms(e,t.next.queue,{},pu())}function Es(){return ta(Qf)}function Ds(){return ko().memoizedState}function Os(){return ko().memoizedState}function ks(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ua(n);var r=Wa(t,e,n);r!==null&&(hu(r,t,n),Ga(r,t,n)),t={cache:ca()},e.payload=t;return}t=t.return}}function As(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ps(e)?Fs(t,n):(n=ii(e,t,n,r),n!==null&&(hu(n,e,r),Is(n,t,r)))}function js(e,t,n){Ms(e,t,n,pu())}function Ms(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ps(e))Fs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,wr(s,o))return ri(e,t,i,0),q===null&&ni(),!1}catch{}if(n=ii(e,t,i,r),n!==null)return hu(n,e,r),Is(n,t,r),!0}return!1}function Ns(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ps(e)){if(t)throw Error(i(479))}else t=ii(e,n,r,2),t!==null&&hu(t,e,2)}function Ps(e){var t=e.alternate;return e===H||t!==null&&t===H}function Fs(e,t){po=W=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Is(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ot(e,n)}}var Ls={readContext:ta,use:Mo,useCallback:yo,useContext:yo,useEffect:yo,useImperativeHandle:yo,useLayoutEffect:yo,useInsertionEffect:yo,useMemo:yo,useReducer:yo,useRef:yo,useState:yo,useDebugValue:yo,useDeferredValue:yo,useTransition:yo,useSyncExternalStore:yo,useId:yo,useHostTransitionStatus:yo,useFormState:yo,useActionState:yo,useOptimistic:yo,useMemoCache:yo,useCacheRefresh:yo};Ls.useEffectEvent=yo;var Rs={readContext:ta,use:Mo,useCallback:function(e,t){return Oo().memoizedState=[e,t===void 0?null:t],e},useContext:ta,useEffect:cs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),os(4194308,4,ms.bind(null,t,e),n)},useLayoutEffect:function(e,t){return os(4194308,4,e,t)},useInsertionEffect:function(e,t){os(4,2,e,t)},useMemo:function(e,t){var n=Oo();t=t===void 0?null:t;var r=e();if(mo){We(!0);try{e()}finally{We(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Oo();if(n!==void 0){var i=n(t);if(mo){We(!0);try{n(t)}finally{We(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=As.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=Oo();return e={current:e},t.memoizedState=e},useState:function(e){e=Wo(e);var t=e.queue,n=js.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gs,useDeferredValue:function(e,t){return ys(Oo(),e,t)},useTransition:function(){var e=Wo(!1);return e=xs.bind(null,H,e.queue,!0,!1),Oo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=Oo();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||zo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,cs(Vo.bind(null,r,o,e),[e]),r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,o,n,t),null),n},useId:function(){var e=Oo(),t=q.identifierPrefix;if(z){var n=ki,r=Oi;n=(r&~(1<<32-Ge(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=ho++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Es,useFormState:$o,useActionState:$o,useOptimistic:function(e){var t=Oo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ns.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:No,useCacheRefresh:function(){return Oo().memoizedState=ks.bind(null,H)},useEffectEvent:function(e){var t=Oo(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},zs={readContext:ta,use:Mo,useCallback:_s,useContext:ta,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Fo,useRef:as,useState:function(){return Fo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){return bs(ko(),U.memoizedState,e,t)},useTransition:function(){var e=Fo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:es,useActionState:es,useOptimistic:function(e,t){return Go(ko(),U,e,t)},useMemoCache:No,useCacheRefresh:Os};zs.useEffectEvent=ds;var Bs={readContext:ta,use:Mo,useCallback:_s,useContext:ta,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Lo,useRef:as,useState:function(){return Lo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){var n=ko();return U===null?ys(n,e,t):bs(n,U.memoizedState,e,t)},useTransition:function(){var e=Lo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:rs,useActionState:rs,useOptimistic:function(e,t){var n=ko();return U===null?(n.baseState=e,[e,n.queue.dispatch]):Go(n,U,e,t)},useMemoCache:No,useCacheRefresh:Os};Bs.useEffectEvent=ds;function Vs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ua(r);i.payload=t,n!=null&&(i.callback=n),t=Wa(e,i,r),t!==null&&(hu(t,e,r),Ga(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ua(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Wa(e,i,r),t!==null&&(hu(t,e,r),Ga(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ua(n);r.tag=2,t!=null&&(r.callback=t),t=Wa(e,r,n),t!==null&&(hu(t,e,n),Ga(t,e,n))}};function Us(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Tr(n,r)||!Tr(i,a):!0}function Ws(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Hs.enqueueReplaceState(t,t.state,null)}function Gs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=m({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ks(e){Qr(e)}function qs(e){console.error(e)}function Js(e){Qr(e)}function Ys(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Xs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){return n=Ua(n),n.tag=3,n.payload={element:null},n.callback=function(){Ys(e,t)},n}function Qs(e){return e=Ua(e),e.tag=3,e}function $s(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Xs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Xs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ec(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Qi(t,n,a,!0),n=no.current,n!==null){switch(n.tag){case 31:case 13:return ro===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ta?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Ta?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(z)return t=no.current,t===null?(r!==Li&&(t=Error(i(423),{cause:r}),Wi(bi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=bi(r,n),a=Zs(e.stateNode,r,a),Ka(e,a),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Li&&(e=Error(i(422),{cause:r}),Wi(bi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=bi(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=bi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Zs(n.stateNode,r,e),Ka(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Qs(a),$s(a,e,n,r),Ka(n,a),!1}n=n.return}while(n!==null);return!1}var tc=Error(i(461)),nc=!1;function rc(e,t,n,r){t.child=e===null?za(t,null,n,r):Ra(t,e.child,n,r)}function ic(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ea(t),r=xo(e,t,n,o,a,i),s=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(z&&s&&Mi(t),t.flags|=1,rc(e,t,r,i),t.child)}function ac(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!di(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,oc(e,t,a,r,i)):(e=mi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!kc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Tr:n,n(o,r)&&e.ref===t.ref)return Oc(e,t,i)}return t.flags|=1,e=fi(a,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Tr(a,r)&&e.ref===t.ref)if(nc=!1,t.pendingProps=r=a,kc(e,i))e.flags&131072&&(nc=!0);else return t.lanes=e.lanes,Oc(e,t,i)}return mc(e,t,n,r,i)}function sc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return lc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ba(t,a===null?null:a.cachePool),a===null?eo():$a(t,a),oo(t);else return r=t.lanes=536870912,lc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ba(t,null),eo(),so(t)):(ba(t,a.cachePool),$a(t,a),so(t),t.memoizedState=null);return rc(e,t,i,n),t.child}function cc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function lc(e,t,n,r,i){var a=ya();return a=a===null?null:{parent:sa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ba(t,null),eo(),oo(t),e!==null&&Qi(e,t,r,!0),t.childLanes=i,null}function uc(e,t){return t=Cc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function dc(e,t,n){return Ra(t,e.child,null,n),e=uc(t,t.pendingProps),e.flags|=2,co(t),t.memoizedState=null,e}function fc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=uc(t,r),t.lanes=536870912,cc(null,e);if(ao(t),(e=R)?(e=rf(e,Ii),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Di===null?null:{id:Oi,overflow:ki},retryLane:536870912,hydrationErrors:null},n=_i(e),n.return=t,t.child=n,L=t,R=null)):e=null,e===null)throw Ri(t);return t.lanes=536870912,null}return uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ao(t),a)if(t.flags&256)t.flags&=-257,t=dc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(nc||Qi(e,t,n,!1),a=(n&e.childLanes)!==0,nc||a){if(r=q,r!==null&&(s=st(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ai(e,s),hu(r,e,s),tc;Du(),t=dc(e,t,n)}else e=o.treeContext,R=cf(s.nextSibling),L=t,z=!0,Fi=null,Ii=!1,e!==null&&Pi(t,e),t=uc(t,r),t.flags|=4096;return t}return e=fi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function mc(e,t,n,r,i){return ea(t),n=xo(e,t,n,r,void 0,i),r=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(z&&r&&Mi(t),t.flags|=1,rc(e,t,n,i),t.child)}function hc(e,t,n,r,i,a){return ea(t),t.updateQueue=null,n=Co(t,r,n,i),So(e),r=To(),e!==null&&!nc?(Eo(e,t,a),Oc(e,t,a)):(z&&r&&Mi(t),t.flags|=1,rc(e,t,n,a),t.child)}function gc(e,t,n,r,i){if(ea(t),t.stateNode===null){var a=ci,o=n.contextType;typeof o==`object`&&o&&(a=ta(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Hs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Va(t),o=n.contextType,a.context=typeof o==`object`&&o?ta(o):ci,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Vs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Hs.enqueueReplaceState(a,a.state,null),Ya(t,r,a,i),Ja(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Gs(n,s);a.props=c;var l=a.context,u=n.contextType;o=ci,typeof u==`object`&&u&&(o=ta(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ws(t,a,r,o),Ba=!1;var f=t.memoizedState;a.state=f,Ya(t,r,a,i),Ja(),l=t.memoizedState,s||f!==l||Ba?(typeof d==`function`&&(Vs(t,n,d,r),l=t.memoizedState),(c=Ba||Us(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ha(e,t),o=t.memoizedProps,u=Gs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ci,typeof l==`object`&&l&&(c=ta(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ws(t,a,r,c),Ba=!1,f=t.memoizedState,a.state=f,Ya(t,r,a,i),Ja();var p=t.memoizedState;o!==d||f!==p||Ba||e!==null&&e.dependencies!==null&&$i(e.dependencies)?(typeof s==`function`&&(Vs(t,n,s,r),p=t.memoizedState),(u=Ba||Us(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&$i(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,pc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ra(t,e.child,null,i),t.child=Ra(t,null,n,i)):rc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Oc(e,t,i),e}function _c(e,t,n,r){return Hi(),t.flags|=256,rc(e,t,n,r),t.child}var vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yc(e){return{baseLanes:e,cachePool:xa()}}function bc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function xc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(V.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(z){if(a?io(t):so(t),(e=R)?(e=rf(e,Ii),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Di===null?null:{id:Oi,overflow:ki},retryLane:536870912,hydrationErrors:null},n=_i(e),n.return=t,t.child=n,L=t,R=null)):e=null,e===null)throw Ri(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(so(t),a=t.mode,c=Cc({mode:`hidden`,children:c},a),r=hi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(null,r)):(io(t),Sc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(io(t),t.flags&=-257,t=wc(e,t,n)):t.memoizedState===null?(so(t),c=r.fallback,a=t.mode,r=Cc({mode:`visible`,children:r.children},a),c=hi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ra(t,e.child,null,n),r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,t=cc(null,r)):(so(t),t.child=e.child,t.flags|=128,t=null);else if(io(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Wi({value:r,source:null,stack:null}),t=wc(e,t,n)}else if(nc||Qi(e,t,n,!1),s=(n&e.childLanes)!==0,nc||s){if(s=q,s!==null&&(r=st(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ai(e,r),hu(s,e,r),tc;af(c)||Du(),t=wc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,R=cf(c.nextSibling),L=t,z=!0,Fi=null,Ii=!1,e!==null&&Pi(t,e),t=Sc(t,r.children),t.flags|=4096);return t}return a?(so(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=fi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=hi(c,a,n,null),c.flags|=2):c=fi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,cc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=yc(n):(a=c.cachePool,a===null?a=xa():(l=sa._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(e.child,r)):(io(t),n=e.child,e=n.sibling,n=fi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Sc(e,t){return t=Cc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Cc(e,t){return e=ui(22,e,null,t),e.lanes=0,e}function wc(e,t,n){return Ra(t,e.child,null,n),e=Sc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Xi(e.return,t,n)}function Ec(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Dc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=V.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,A(V,o),rc(e,t,r,n),r=z?wi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tc(e,n,t);else if(e.tag===19)Tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&lo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ec(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&lo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ec(t,!0,n,null,a,r);break;case`together`:Ec(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Oc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Qi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=fi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=fi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&$i(e))):!0}function Ac(e,t,n){switch(t.tag){case 3:_e(t,t.stateNode.containerInfo),Ji(t,sa,e.memoizedState.cache),Hi();break;case 27:case 5:ye(t);break;case 4:_e(t,t.stateNode.containerInfo);break;case 10:Ji(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ao(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(io(t),e=Oc(e,t,n),e===null?null:e.sibling):xc(e,t,n):(io(t),t.flags|=128,null);io(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(Qi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Dc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),A(V,V.current),r)break;return null;case 22:return t.lanes=0,sc(e,t,n,t.pendingProps);case 24:Ji(t,sa,e.memoizedState.cache)}return Oc(e,t,n)}function jc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)nc=!0;else{if(!kc(e,n)&&!(t.flags&128))return nc=!1,Ac(e,t,n);nc=!!(e.flags&131072)}else nc=!1,z&&t.flags&1048576&&ji(t,wi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Oa(t.elementType),t.type=e,typeof e==`function`)di(e)?(r=Gs(e,r),t.tag=1,t=gc(null,t,e,r,n)):(t.tag=0,t=mc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=ic(null,t,e,r,n);break a}else if(a===T){t.tag=14,t=ac(null,t,e,r,n);break a}}throw t=oe(e)||e,Error(i(306,t,``))}}return t;case 0:return mc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Gs(r,t.pendingProps),gc(e,t,r,a,n);case 3:a:{if(_e(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ha(e,t),Ya(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ji(t,sa,r),r!==o.cache&&Zi(t,[sa],n,!0),Ja(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=_c(e,t,r,n);break a}else if(r!==a){a=bi(Error(i(424)),t),Wi(a),t=_c(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(R=cf(e.firstChild),L=t,z=!0,Fi=null,Ii=!0,n=za(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Hi(),r===a){t=Oc(e,t,n);break a}rc(e,t,r,n)}t=t.child}return t;case 26:return pc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(n=t.type,e=t.pendingProps,r=Bd(he.current).createElement(n),r[pt]=t,r[mt]=e,Pd(r,n,e),Tt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ye(t),e===null&&z&&(r=t.stateNode=ff(t.type,t.pendingProps,he.current),L=t,Ii=!0,a=R,Zd(t.type)?(lf=a,R=cf(r.firstChild)):R=a),rc(e,t,t.pendingProps.children,n),pc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=R)&&(r=tf(r,t.type,t.pendingProps,Ii),r===null?a=!1:(t.stateNode=r,L=t,R=cf(r.firstChild),Ii=!1,a=!0)),a||Ri(t)),ye(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=xo(e,t,wo,null,null,n),Qf._currentValue=a),pc(e,t),rc(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&(n=nf(n,t.pendingProps,Ii),n===null?e=!1:(t.stateNode=n,L=t,R=null,e=!0)),e||Ri(t)),null;case 13:return xc(e,t,n);case 4:return _e(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ra(t,null,r,n):rc(e,t,r,n),t.child;case 11:return ic(e,t,t.type,t.pendingProps,n);case 7:return rc(e,t,t.pendingProps,n),t.child;case 8:return rc(e,t,t.pendingProps.children,n),t.child;case 12:return rc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Ji(t,t.type,r.value),rc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,ea(t),a=ta(a),r=r(a),t.flags|=1,rc(e,t,r,n),t.child;case 14:return ac(e,t,t.type,t.pendingProps,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 19:return Dc(e,t,n);case 31:return fc(e,t,n);case 22:return sc(e,t,n,t.pendingProps);case 24:return ea(t),r=ta(sa),e===null?(a=ya(),a===null&&(a=q,o=ca(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Va(t),Ji(t,sa,a)):((e.lanes&n)!==0&&(Ha(e,t),Ya(t,null,null,n),Ja()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ji(t,sa,r),r!==a.cache&&Zi(t,[sa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ji(t,sa,r))),rc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Mc(e){e.flags|=4}function Nc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw ka=Ta,Ca}else e.flags&=-16777217}function Pc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw ka=Ta,Ca}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:nt(),e.lanes|=t,Yl|=t)}function Ic(e,t){if(!z)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function G(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Lc(e,t,n){var r=t.pendingProps;switch(Ni(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return G(t),null;case 1:return G(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Yi(sa),ve(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Vi(t)?Mc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ui())),G(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Mc(t),o===null?(G(t),Nc(t,a,null,r,n)):(G(t),Pc(t,o))):o?o===e.memoizedState?(G(t),t.flags&=-16777217):(Mc(t),G(t),Pc(t,o)):(e=e.memoizedProps,e!==r&&Mc(t),G(t),Nc(t,a,e,r,n)),null;case 27:if(be(t),n=he.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return G(t),null}e=pe.current,Vi(t)?zi(t,e):(e=ff(a,r,n),t.stateNode=e,Mc(t))}return G(t),null;case 5:if(be(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return G(t),null}if(o=pe.current,Vi(t))zi(t,o);else{var s=Bd(he.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[pt]=t,o[mt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Mc(t)}}return G(t),Nc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=he.current,Vi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=L,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[pt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Ri(t,!0)}else e=Bd(e).createTextNode(r),e[pt]=t,t.stateNode=e}return G(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Vi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[pt]=t}else Hi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),e=!1}else n=Ui(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(co(t),t):(co(t),null);if(t.flags&128)throw Error(i(558))}return G(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Vi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[pt]=t}else Hi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),a=!1}else a=Ui(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(co(t),t):(co(t),null)}return co(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),G(t),null);case 4:return ve(),e===null&&Sd(t.stateNode.containerInfo),G(t),null;case 10:return Yi(t.type),G(t),null;case 19:if(fe(V),r=t.memoizedState,r===null)return G(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Ic(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=lo(e),o!==null){for(t.flags|=128,Ic(r,!1),e=o.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)pi(n,e),n=n.sibling;return A(V,V.current&1|2),z&&Ai(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ne()>tu&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304)}else{if(!a)if(e=lo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Ic(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!z)return G(t),null}else 2*Ne()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Ic(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(G(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ne(),e.sibling=null,n=V.current,A(V,a?n&1|2:n&1),z&&Ai(t,r.treeForkCount),e);case 22:case 23:return co(t),to(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(G(t),t.subtreeFlags&6&&(t.flags|=8192)):G(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&fe(va),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Yi(sa),G(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Rc(e,t){switch(Ni(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yi(sa),ve(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return be(t),null;case 31:if(t.memoizedState!==null){if(co(t),t.alternate===null)throw Error(i(340));Hi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(co(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Hi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return fe(V),null;case 4:return ve(),null;case 10:return Yi(t.type),null;case 22:case 23:return co(t),to(),e!==null&&fe(va),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yi(sa),null;case 25:return null;default:return null}}function zc(e,t){switch(Ni(t),t.tag){case 3:Yi(sa),ve();break;case 26:case 27:case 5:be(t);break;case 4:ve();break;case 31:t.memoizedState!==null&&co(t);break;case 13:co(t);break;case 19:fe(V);break;case 10:Yi(t.type);break;case 22:case 23:co(t),to(),e!==null&&fe(va);break;case 24:Yi(sa)}}function Bc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Vc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Hc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{B(t,n)}catch(t){Z(e,e.return,t)}}}function Uc(e,t,n){n.props=Gs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Wc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Gc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Kc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function qc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[mt]=t}catch(t){Z(e,e.return,t)}}function Jc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Yc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=an));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Xc(e,t,n),e=e.sibling;e!==null;)Xc(e,t,n),e=e.sibling}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[pt]=e,t[mt]=n}catch(t){Z(e,e.return,t)}}var $c=!1,el=!1,tl=!1,nl=typeof WeakSet==`function`?WeakSet:Set,rl=null;function il(e,t){if(e=e.containerInfo,Rd=sp,e=kr(e),Ar(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,rl=t;rl!==null;)if(t=rl,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,rl=e;else for(;rl!==null;){switch(t=rl,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Gs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,rl=e;break}rl=t.return}}function al(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Bc(5,n);break;case 1:if(bl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Gs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Hc(n),r&512&&Wc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{B(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Qc(n);case 26:case 5:bl(e,n),t===null&&r&4&&Kc(n),r&512&&Wc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||$c,!r){t=t!==null&&t.memoizedState!==null||el,i=$c;var a=el;$c=r,(el=t)&&!a?Sl(e,n,(n.subtreeFlags&8772)!=0):bl(e,n),$c=i,el=a}break;case 30:break;default:bl(e,n)}}function ol(e){var t=e.alternate;t!==null&&(e.alternate=null,ol(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sl=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(Ue&&typeof Ue.onCommitFiberUnmount==`function`)try{Ue.onCommitFiberUnmount(He,n)}catch{}switch(n.tag){case 26:el||Gc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:el||Gc(n,t);var r=sl,i=cl;Zd(n.type)&&(sl=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),sl=r,cl=i;break;case 5:el||Gc(n,t);case 6:if(r=sl,i=cl,sl=null,ll(e,t,n),sl=r,cl=i,sl!==null)if(cl)try{(sl.nodeType===9?sl.body:sl.nodeName===`HTML`?sl.ownerDocument.body:sl).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{sl.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:sl!==null&&(cl?(e=sl,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(sl,n.stateNode));break;case 4:r=sl,i=cl,sl=n.stateNode.containerInfo,cl=!0,ll(e,t,n),sl=r,cl=i;break;case 0:case 11:case 14:case 15:Vc(2,n,t),el||Vc(4,n,t),ll(e,t,n);break;case 1:el||(Gc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Uc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:el=(r=el)||n.memoizedState!==null,ll(e,t,n),el=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new nl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new nl),t;default:throw Error(i(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){sl=c.stateNode,cl=!1;break a}break;case 5:sl=c.stateNode,cl=!1;break a;case 3:case 4:sl=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(sl===null)throw Error(i(160));ul(o,s,a),sl=null,cl=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Vc(3,e,e.return),Bc(3,e),Vc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&64&&$c&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=gl;if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[bt]||o[pt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[pt]=e,Tt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[pt]=e,Tt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&qc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),n!==null&&r&4&&qc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),e.flags&32){a=e.stateNode;try{Xt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,qc(e,a,n===null?a:n.memoizedProps)),r&1024&&(tl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=gl,gl=gf(t.containerInfo),hl(t,e),gl=a,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}tl&&(tl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Ne()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=$c,d=el;if($c=u||a,el=d||l,hl(t,e),el=d,$c=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||$c||el||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Jc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Zc(e,Yc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Xt(o,``),n.flags&=-33),Zc(e,Yc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Xc(e,Yc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)al(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vc(4,t,t.return),xl(t);break;case 1:Gc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Uc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Gc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Bc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Xa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Hc(a),Wc(a,a.return);break;case 27:Qc(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&Kc(a),Wc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Wc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&la(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&la(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Bc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&la(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Bc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Vc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;rl!==null;){var n=rl;switch(n.tag){case 0:case 11:case 15:Vc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:la(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,rl=r;else a:for(n=e;rl!==null;){r=rl;var i=r.sibling,a=r.return;if(ol(r),r===n){rl=null;break a}if(i!==null){i.return=a,rl=i;break a}rl=a}}}var Ll={getCacheForType:function(e){var t=ta(sa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ta(sa).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:O.T===null?ut():dd()}function mu(){if(Jl===0)if(!(Y&536870912)||z){var e=Xe;Xe<<=1,!(Xe&3932160)&&(Xe=262144),Jl=e}else Jl=536870912;return e=no.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),rt(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||et(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Vl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Ne(),10<a)){if(yu(r,t,Jl,!Bl),$e(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:an},jl(t,a,d);var m=(a&62914560)===a?$l-Ne():(a&4194048)===a?eu-Ne():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!wr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ge(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&at(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,qi=Ki=null,Do(e),Ma=null,Na=0,e=J;for(;e!==null;)zc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=fi(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=et(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ge(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,ni(),n}function Cu(e,t){H=null,O.H=Ls,t===Sa||t===wa?(t=Aa(),X=3):t===Ca?(t=Aa(),X=4):X=t===tc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Ys(e,bi(t,e.current)))}function wu(){var e=no.current;return e===null?!0:(Y&4194048)===Y?ro===null:(Y&62914560)===Y||Y&536870912?e===ro:!1}function Tu(){var e=O.H;return O.H=Ls,e===null?Ls:e}function Eu(){var e=O.A;return O.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&no.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:no.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,qi=Ki=null,K=r,O.H=i,O.A=a,J===null&&(q=null,Y=0,ni()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),a=Eu();q!==e||Y!==t?(nu=null,tu=Ne()+500,Su(e,t)):Vl=et(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(Ea(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Ea(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return qi=Ki=null,O.H=r,O.A=a,K=n,J===null?(q=null,Y=0,ni(),Wl):0}function ju(){for(;J!==null&&!je();)Mu(J)}function Mu(e){var t=jc(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=hc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=hc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:Do(t);default:zc(n,t),t=J=pi(t,Ul),t=jc(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){qi=Ki=null,Do(t),Ma=null,Na=0;var i=t.return;try{if(ec(e,i,t,n,Y)){Wl=1,Ys(e,bi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Ys(e,bi(n,e.current)),J=null;return}t.flags&32768?(z||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=no.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Lc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=Rc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ti,it(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Le,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=O.T,O.T=null,a=k.p,k.p=2,s=K,K|=4;try{il(e,t,n)}finally{K=s,k.p=a,O.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=kr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Or(s.ownerDocument.documentElement,s)){if(c!==null&&Ar(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Dr(s,h),v=Dr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,k.p=r,O.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=K;K|=4;try{al(e,t.alternate,t)}finally{K=i,k.p=r,O.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Me();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),lt(n),t=t.stateNode,Ue&&typeof Ue.onCommitFiberRoot==`function`)try{Ue.onCommitFiberRoot(He,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=O.T,i=k.p,k.p=2,O.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{O.T=t,k.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,la(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=lt(su),r=O.T,a=k.p;try{k.p=32>n?32:n,O.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(i(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),Ue&&typeof Ue.onPostCommitFiberRoot==`function`)try{Ue.onPostCommitFiberRoot(He,o)}catch{}return!0}finally{k.p=a,O.T=r,Vu(e,t)}}function Wu(e,t,n){t=bi(n,t),t=Zs(e.stateNode,t,2),e=Wa(e,t,2),e!==null&&(rt(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=bi(n,e),n=Qs(2),r=Wa(t,n,2),r!==null&&($s(n,r,t,e),rt(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>Ne()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=nt()),e=ai(e,t),e!==null&&(rt(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return ke(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ge(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=$e(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||et(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ne(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ge(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=tt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=$e(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ae(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||et(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ae(r),lt(n)){case 2:case 8:n=Ie;break;case 32:n=Le;break;case 268435456:n=ze;break;default:n=Le}return r=cd.bind(null,e),n=ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ae(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=$e(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Ne()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?ke(Fe,ad):od()})}function dd(){if(nd===0){var e=fa;e===0&&(e=Ye,Ye<<=1,!(Ye&261888)&&(Ye=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:rn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[mt]||null).action),o=r.submitter;o&&(t=(t=o[mt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new En(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Cs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Cs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Xr.length;hd++){var gd=Xr[hd];Zr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}Zr(Hr,`onAnimationEnd`),Zr(Ur,`onAnimationIteration`),Zr(Wr,`onAnimationStart`),Zr(`dblclick`,`onDoubleClick`),Zr(`focusin`,`onFocus`),Zr(`focusout`,`onBlur`),Zr(Gr,`onTransitionRun`),Zr(Kr,`onTransitionStart`),Zr(qr,`onTransitionCancel`),Zr(Jr,`onTransitionEnd`),kt(`onMouseEnter`,[`mouseout`,`mouseover`]),kt(`onMouseLeave`,[`mouseout`,`mouseover`]),kt(`onPointerEnter`,[`pointerout`,`pointerover`]),kt(`onPointerLeave`,[`pointerout`,`pointerover`]),Ot(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ot(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ot(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ot(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ot(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ot(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Qr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Qr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[gt];n===void 0&&(n=t[gt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Et.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!hn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=St(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}fn(function(){var r=a,i=sn(n),s=[];a:{var c=Yr.get(e);if(c!==void 0){var l=En,u=e;switch(e){case`keypress`:if(xn(n)===0)break a;case`keydown`:case`keyup`:l=Wn;break;case`focusin`:u=`focus`,l=Fn;break;case`focusout`:u=`blur`,l=Fn;break;case`beforeblur`:case`afterblur`:l=Fn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Nn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Pn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Kn;break;case Hr:case Ur:case Wr:l=In;break;case Jr:l=qn;break;case`scroll`:case`scrollend`:l=On;break;case`wheel`:l=Jn;break;case`copy`:case`cut`:case`paste`:l=Ln;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Gn;break;case`toggle`:case`beforetoggle`:l=Yn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=pn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==on&&(u=n.relatedTarget||n.fromElement)&&(St(u)||u[ht]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?St(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Nn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Gn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:M(l),h=u==null?c:M(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,St(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?M(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=pr;else if(P(c))if(mr)v=Sr;else{v=br;var y=I}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&en(r.elementType)&&(v=pr):v=xr;if(v&&=v(e,r)){F(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Kt(c,`number`,c.value)}switch(y=r?M(r):window,e){case`focusin`:(P(y)||y.contentEditable===`true`)&&(Mr=y,Nr=r,Pr=null);break;case`focusout`:Pr=Nr=Mr=null;break;case`mousedown`:Fr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Fr=!1,Ir(s,n,i);break;case`selectionchange`:if(jr)break;case`keydown`:case`keyup`:Ir(s,n,i)}var b;if(Zn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else ar?rr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(er&&n.locale!==`ko`&&(ar||x!==`onCompositionStart`?x===`onCompositionEnd`&&ar&&(b=bn()):(_n=i,vn=`value`in _n?_n.value:_n.textContent,ar=!0)),y=Ed(r,x),0<y.length&&(x=new Rn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=ir(n),b!==null&&(x.data=b)))),(b=$n?or(e,n):sr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Rn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=pn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=pn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=pn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=pn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Xt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Xt(e,``+r);break;case`className`:Ft(e,`class`,r);break;case`tabIndex`:Ft(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ft(e,n,r);break;case`style`:$t(e,r,o);break;case`data`:if(t!==`object`){Ft(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=rn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=rn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=an);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=rn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Pt(e,`popover`,r);break;case`xlinkActuate`:It(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:It(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:It(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:It(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:It(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:It(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:It(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:It(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:It(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Pt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=tn.get(n)||n,Pt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:$t(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Xt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Xt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=an);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Dt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[mt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Pt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Gt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&qt(e,!!r,n,!0):qt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Yt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(en(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Wt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?qt(e,!!n,n?[]:``,!1):qt(e,!!n,t,!0)):qt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Jt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(en(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[bt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),xt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[bt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=k.d;k.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Ct(e);t!==null&&t.tag===5&&t.type===`form`?Ts(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=N(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Tt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+N(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+N(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+N(n.imageSizes)+`"]`)):i+=`[href="`+N(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=m({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Tt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+N(r)+`"][href="`+N(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=m({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Tt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=wt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=m({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Tt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=wt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Tt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=wt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Tt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=he.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=wt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=wt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=wt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+N(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Tt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+N(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+N(n.href)+`"]`);if(r)return t.instance=r,Tt(r),r;var a=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Tt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Tt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Tt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Tt(a),a):(r=n,(a=mf.get(o))&&(r=m({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Tt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[bt]||a[pt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Tt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Tt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=j(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=j(0),this.hiddenUpdates=j(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ui(3,null,null,t),e.current=a,a.stateNode=e,t=ca(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Va(a),e}function tp(e){return e?(e=ci,e):ci}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ua(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Wa(e,r,t),n!==null&&(hu(n,e,t),Ga(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ai(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ct(t);var n=ai(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=2,up(e,t,n,r)}finally{k.p=a,O.T=i}}function lp(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=8,up(e,t,n,r)}finally{k.p=a,O.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Ct(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Qe(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ge(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=Ne()+500,id(0,!1))}}break;case 31:case 13:s=ai(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=sn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=St(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Pe()){case Fe:return 2;case Ie:return 8;case Le:case Re:return 32;case ze:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ct(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=St(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,dt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,dt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);on=r,n.target.dispatchEvent(r),on=null}else return t=Ct(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Ct(n);a!==null&&(e.splice(t,3),t-=3,Cs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[mt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[mt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[ht]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=ut();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));k.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{He=zp.inject(Rp),Ue=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ks,s=qs,c=Js;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[ht]=t.current,Sd(e),new Fp(t)}})),_=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()}));function v(e,t){return function(){return e.apply(t,arguments)}}var{toString:y}=Object.prototype,{getPrototypeOf:b}=Object,{iterator:x,toStringTag:S}=Symbol,C=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),w=(e,t)=>{let n=e,r=[];for(;n!=null&&n!==Object.prototype;){if(r.indexOf(n)!==-1)return!1;if(r.push(n),C(n,t))return!0;n=b(n)}return!1},ee=(e,t)=>e!=null&&w(e,t)?e[t]:void 0,te=(e=>t=>{let n=y.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),T=e=>(e=e.toLowerCase(),t=>te(t)===e),E=e=>t=>typeof t===e,{isArray:ne}=Array,re=E(`undefined`);function D(e){return e!==null&&!re(e)&&e.constructor!==null&&!re(e.constructor)&&se(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}var ie=T(`ArrayBuffer`);function ae(e){let t;return t=typeof ArrayBuffer<`u`&&ArrayBuffer.isView?ArrayBuffer.isView(e):e&&e.buffer&&ie(e.buffer),t}var oe=E(`string`),se=E(`function`),O=E(`number`),k=e=>typeof e==`object`&&!!e,ce=e=>e===!0||e===!1,le=e=>{if(!k(e))return!1;let t=b(e);return(t===null||t===Object.prototype||b(t)===null)&&!w(e,S)&&!w(e,x)},ue=e=>{if(!k(e)||D(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},de=T(`Date`),fe=T(`File`),A=e=>!!(e&&e.uri!==void 0),pe=e=>e&&e.getParts!==void 0,me=T(`Blob`),he=T(`FileList`),ge=e=>k(e)&&se(e.pipe);function _e(){return typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}}var ve=_e(),ye=ve.FormData===void 0?void 0:ve.FormData,be=e=>{if(!e)return!1;if(ye&&e instanceof ye)return!0;let t=b(e);if(!t||t===Object.prototype||!se(e.append))return!1;let n=te(e);return n===`formdata`||n===`object`&&se(e.toString)&&e.toString()===`[object FormData]`},xe=T(`URLSearchParams`),[Se,Ce,we,Te]=[`ReadableStream`,`Request`,`Response`,`Headers`].map(T),Ee=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,``);function De(e,t,{allOwnKeys:n=!1}={}){if(e==null)return;let r,i;if(typeof e!=`object`&&(e=[e]),ne(e))for(r=0,i=e.length;r<i;r++)t.call(null,e[r],r,e);else{if(D(e))return;let i=n?Object.getOwnPropertyNames(e):Object.keys(e),a=i.length,o;for(r=0;r<a;r++)o=i[r],t.call(null,e[o],o,e)}}function Oe(e,t){if(D(e))return null;t=t.toLowerCase();let n=Object.keys(e),r=n.length,i;for(;r-->0;)if(i=n[r],t===i.toLowerCase())return i;return null}var ke=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,Ae=e=>!re(e)&&e!==ke;function je(...e){let{caseless:t,skipUndefined:n}=Ae(this)&&this||{},r={},i=(e,i)=>{if(i===`__proto__`||i===`constructor`||i===`prototype`)return;let a=t&&typeof i==`string`&&Oe(r,i)||i,o=C(r,a)?r[a]:void 0;le(o)&&le(e)?r[a]=je(o,e):le(e)?r[a]=je({},e):ne(e)?r[a]=e.slice():(!n||!re(e))&&(r[a]=e)};for(let t=0,n=e.length;t<n;t++){let n=e[t];if(!n||D(n)||(De(n,i),typeof n!=`object`||ne(n)))continue;let r=Object.getOwnPropertySymbols(n);for(let e=0;e<r.length;e++){let t=r[e];Ue.call(n,t)&&i(n[t],t)}}return r}var Me=(e,t,n,{allOwnKeys:r}={})=>(De(t,(t,r)=>{n&&se(t)?Object.defineProperty(e,r,{__proto__:null,value:v(t,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,r,{__proto__:null,value:t,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),Ne=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),Pe=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:t.prototype}),n&&Object.assign(e.prototype,n)},Fe=(e,t,n,r)=>{let i,a,o,s={};if(t||={},e==null)return t;do{for(i=Object.getOwnPropertyNames(e),a=i.length;a-->0;)o=i[a],(!r||r(o,e,t))&&!s[o]&&(t[o]=e[o],s[o]=!0);e=n!==!1&&b(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},Ie=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;let r=e.indexOf(t,n);return r!==-1&&r===n},Le=e=>{if(!e)return null;if(ne(e))return e;let t=e.length;if(!O(t))return null;let n=Array(t);for(;t-->0;)n[t]=e[t];return n},Re=(e=>t=>e&&t instanceof e)(typeof Uint8Array<`u`&&b(Uint8Array)),ze=(e,t)=>{let n=(e&&e[x]).call(e),r;for(;(r=n.next())&&!r.done;){let n=r.value;t.call(e,n[0],n[1])}},Be=(e,t)=>{let n,r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},Ve=T(`HTMLFormElement`),He=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(e,t,n){return t.toUpperCase()+n}),{propertyIsEnumerable:Ue}=Object.prototype,We=T(`RegExp`),Ge=(e,t)=>{let n=Object.getOwnPropertyDescriptors(e),r={};De(n,(n,i)=>{let a;(a=t(n,i,e))!==!1&&(r[i]=a||n)}),Object.defineProperties(e,r)},Ke=e=>{Ge(e,(t,n)=>{if(se(e)&&[`arguments`,`caller`,`callee`].includes(n))return!1;let r=e[n];if(se(r)){if(t.enumerable=!1,`writable`in t){t.writable=!1;return}t.set||=()=>{throw Error(`Can not rewrite read-only method '`+n+`'`)}}})},qe=(e,t)=>{let n={},r=e=>{e.forEach(e=>{n[e]=!0})};return ne(e)?r(e):r(String(e).split(t)),n},Je=()=>{},Ye=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t;function Xe(e){return!!(e&&se(e.append)&&e[S]===`FormData`&&e[x])}var Ze=e=>{let t=new WeakSet,n=e=>{if(k(e)){if(t.has(e))return;if(D(e))return e;if(!(`toJSON`in e)){t.add(e);let r=ne(e)?[]:{};return De(e,(e,t)=>{let i=n(e);!re(i)&&(r[t]=i)}),t.delete(e),r}}return e};return n(e)},Qe=T(`AsyncFunction`),$e=e=>e&&(k(e)||se(e))&&se(e.then)&&se(e.catch),et=((e,t)=>e?setImmediate:t?((e,t)=>(ke.addEventListener(`message`,({source:n,data:r})=>{n===ke&&r===e&&t.length&&t.shift()()},!1),n=>{t.push(n),ke.postMessage(e,`*`)}))(`axios@${Math.random()}`,[]):e=>setTimeout(e))(typeof setImmediate==`function`,se(ke.postMessage)),tt=typeof queueMicrotask<`u`?queueMicrotask.bind(ke):typeof process<`u`&&process.nextTick||et,nt=e=>e!=null&&se(e[x]),j={isArray:ne,isArrayBuffer:ie,isBuffer:D,isFormData:be,isArrayBufferView:ae,isString:oe,isNumber:O,isBoolean:ce,isObject:k,isPlainObject:le,isEmptyObject:ue,isReadableStream:Se,isRequest:Ce,isResponse:we,isHeaders:Te,isUndefined:re,isDate:de,isFile:fe,isReactNativeBlob:A,isReactNative:pe,isBlob:me,isRegExp:We,isFunction:se,isStream:ge,isURLSearchParams:xe,isTypedArray:Re,isFileList:he,forEach:De,merge:je,extend:Me,trim:Ee,stripBOM:Ne,inherits:Pe,toFlatObject:Fe,kindOf:te,kindOfTest:T,endsWith:Ie,toArray:Le,forEachEntry:ze,matchAll:Be,isHTMLForm:Ve,hasOwnProperty:C,hasOwnProp:C,hasOwnInPrototypeChain:w,getSafeProp:ee,reduceDescriptors:Ge,freezeMethods:Ke,toObjectSet:qe,toCamelCase:He,noop:Je,toFiniteNumber:Ye,findKey:Oe,global:ke,isContextDefined:Ae,isSpecCompliantForm:Xe,toJSONObject:Ze,isAsyncFn:Qe,isThenable:$e,setImmediate:et,asap:tt,isIterable:nt,isSafeIterable:e=>e!=null&&w(e,x)&&nt(e)},rt=j.toObjectSet([`age`,`authorization`,`content-length`,`content-type`,`etag`,`expires`,`from`,`host`,`if-modified-since`,`if-unmodified-since`,`last-modified`,`location`,`max-forwards`,`proxy-authorization`,`referer`,`retry-after`,`user-agent`]),it=e=>{let t={},n,r,i;return e&&e.split(`
`).forEach(function(e){i=e.indexOf(`:`),n=e.substring(0,i).trim().toLowerCase(),r=e.substring(i+1).trim(),!(!n||t[n]&&rt[n])&&(n===`set-cookie`?t[n]?t[n].push(r):t[n]=[r]:t[n]=t[n]?t[n]+`, `+r:r)}),t};function at(e){let t=0,n=e.length;for(;t<n;){let n=e.charCodeAt(t);if(n!==9&&n!==32)break;t+=1}for(;n>t;){let t=e.charCodeAt(n-1);if(t!==9&&t!==32)break;--n}return t===0&&n===e.length?e:e.slice(t,n)}var ot=RegExp(`[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+`,`g`),st=RegExp(`[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+`,`g`);function ct(e,t){return j.isArray(e)?e.map(e=>ct(e,t)):at(String(e).replace(t,``))}var lt=e=>ct(e,ot),ut=e=>ct(e,st);function dt(e){let t=Object.create(null);return j.forEach(e.toJSON(),(e,n)=>{t[n]=ut(e)}),t}var ft=Symbol(`internals`);function pt(e){return e&&String(e).trim().toLowerCase()}function mt(e){return e===!1||e==null?e:j.isArray(e)?e.map(mt):lt(String(e))}function ht(e){let t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g,r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}var gt=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function _t(e,t,n,r,i){if(j.isFunction(r))return r.call(this,t,n);if(i&&(t=n),j.isString(t)){if(j.isString(r))return t.indexOf(r)!==-1;if(j.isRegExp(r))return r.test(t)}}function vt(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function yt(e,t){let n=j.toCamelCase(` `+t);[`get`,`set`,`has`].forEach(r=>{Object.defineProperty(e,r+n,{__proto__:null,value:function(e,n,i){return this[r].call(this,t,e,n,i)},configurable:!0})})}var bt=class{constructor(e){e&&this.set(e)}set(e,t,n){let r=this;function i(e,t,n){let i=pt(t);if(!i)return;let a=j.findKey(r,i);(!a||r[a]===void 0||n===!0||n===void 0&&r[a]!==!1)&&(r[a||t]=mt(e))}let a=(e,t)=>j.forEach(e,(e,n)=>i(e,n,t));if(j.isPlainObject(e)||e instanceof this.constructor)a(e,t);else if(j.isString(e)&&(e=e.trim())&&!gt(e))a(it(e),t);else if(j.isObject(e)&&j.isSafeIterable(e)){let n=Object.create(null),r,i;for(let t of e){if(!j.isArray(t))throw TypeError(`Object iterator must return a key-value pair`);i=t[0],j.hasOwnProp(n,i)?(r=n[i],n[i]=j.isArray(r)?[...r,t[1]]:[r,t[1]]):n[i]=t[1]}a(n,t)}else e!=null&&i(t,e,n);return this}get(e,t){if(e=pt(e),e){let n=j.findKey(this,e);if(n){let e=this[n];if(!t)return e;if(t===!0)return ht(e);if(j.isFunction(t))return t.call(this,e,n);if(j.isRegExp(t))return t.exec(e);throw TypeError(`parser must be boolean|regexp|function`)}}}has(e,t){if(e=pt(e),e){let n=j.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||_t(this,this[n],n,t)))}return!1}delete(e,t){let n=this,r=!1;function i(e){if(e=pt(e),e){let i=j.findKey(n,e);i&&(!t||_t(n,n[i],i,t))&&(delete n[i],r=!0)}}return j.isArray(e)?e.forEach(i):i(e),r}clear(e){let t=Object.keys(this),n=t.length,r=!1;for(;n--;){let i=t[n];(!e||_t(this,this[i],i,e,!0))&&(delete this[i],r=!0)}return r}normalize(e){let t=this,n={};return j.forEach(this,(r,i)=>{let a=j.findKey(n,i);if(a){t[a]=mt(r),delete t[i];return}let o=e?vt(i):String(i).trim();o!==i&&delete t[i],t[o]=mt(r),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){let t=Object.create(null);return j.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&j.isArray(n)?n.join(`, `):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+`: `+t).join(`
`)}getSetCookie(){return this.get(`set-cookie`)||[]}get[Symbol.toStringTag](){return`AxiosHeaders`}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){let n=new this(e);return t.forEach(e=>n.set(e)),n}static accessor(e){let t=(this[ft]=this[ft]={accessors:{}}).accessors,n=this.prototype;function r(e){let r=pt(e);t[r]||(yt(n,e),t[r]=!0)}return j.isArray(e)?e.forEach(r):r(e),this}};bt.accessor([`Content-Type`,`Content-Length`,`Accept`,`Accept-Encoding`,`User-Agent`,`Authorization`]),j.reduceDescriptors(bt.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(e){this[n]=e}}}),j.freezeMethods(bt);var xt=`[REDACTED ****]`;function St(e){if(j.hasOwnProp(e,`toJSON`))return!0;let t=Object.getPrototypeOf(e);for(;t&&t!==Object.prototype;){if(j.hasOwnProp(t,`toJSON`))return!0;t=Object.getPrototypeOf(t)}return!1}function Ct(e,t){let n=new Set(t.map(e=>String(e).toLowerCase())),r=[],i=e=>{if(typeof e!=`object`||!e||j.isBuffer(e))return e;if(r.indexOf(e)!==-1)return;e instanceof bt&&(e=e.toJSON()),r.push(e);let t;if(j.isArray(e))t=[],e.forEach((e,n)=>{let r=i(e);j.isUndefined(r)||(t[n]=r)});else{if(!j.isPlainObject(e)&&St(e))return r.pop(),e;t=Object.create(null);for(let[r,a]of Object.entries(e)){let e=n.has(r.toLowerCase())?xt:i(a);j.isUndefined(e)||(t[r]=e)}}return r.pop(),t};return i(e)}var M=class e extends Error{static from(t,n,r,i,a,o){let s=new e(t.message,n||t.code,r,i,a);return Object.defineProperty(s,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),s.name=t.name,t.status!=null&&s.status==null&&(s.status=t.status),o&&Object.assign(s,o),s}constructor(e,t,n,r,i){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name=`AxiosError`,this.isAxiosError=!0,t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),i&&(this.response=i,this.status=i.status)}toJSON(){let e=this.config,t=e&&j.hasOwnProp(e,`redact`)?e.redact:void 0,n=j.isArray(t)&&t.length>0?Ct(e,t):j.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:n,code:this.code,status:this.status}}};M.ERR_BAD_OPTION_VALUE=`ERR_BAD_OPTION_VALUE`,M.ERR_BAD_OPTION=`ERR_BAD_OPTION`,M.ECONNABORTED=`ECONNABORTED`,M.ETIMEDOUT=`ETIMEDOUT`,M.ECONNREFUSED=`ECONNREFUSED`,M.ERR_NETWORK=`ERR_NETWORK`,M.ERR_FR_TOO_MANY_REDIRECTS=`ERR_FR_TOO_MANY_REDIRECTS`,M.ERR_DEPRECATED=`ERR_DEPRECATED`,M.ERR_BAD_RESPONSE=`ERR_BAD_RESPONSE`,M.ERR_BAD_REQUEST=`ERR_BAD_REQUEST`,M.ERR_CANCELED=`ERR_CANCELED`,M.ERR_NOT_SUPPORT=`ERR_NOT_SUPPORT`,M.ERR_INVALID_URL=`ERR_INVALID_URL`,M.ERR_FORM_DATA_DEPTH_EXCEEDED=`ERR_FORM_DATA_DEPTH_EXCEEDED`;function wt(e){return j.isPlainObject(e)||j.isArray(e)}function Tt(e){return j.endsWith(e,`[]`)?e.slice(0,-2):e}function Et(e,t,n){return e?e.concat(t).map(function(e,t){return e=Tt(e),!n&&t?`[`+e+`]`:e}).join(n?`.`:``):t}function Dt(e){return j.isArray(e)&&!e.some(wt)}var Ot=j.toFlatObject(j,{},null,function(e){return/^is[A-Z]/.test(e)});function kt(e,t,n){if(!j.isObject(e))throw TypeError(`target must be an object`);t||=new FormData,n=j.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(e,t){return!j.isUndefined(t[e])});let r=n.metaTokens,i=n.visitor||m,a=n.dots,o=n.indexes,s=n.Blob||typeof Blob<`u`&&Blob,c=n.maxDepth===void 0?100:n.maxDepth,l=s&&j.isSpecCompliantForm(t),u=[];if(!j.isFunction(i))throw TypeError(`visitor must be a function`);function d(e){if(e===null)return``;if(j.isDate(e))return e.toISOString();if(j.isBoolean(e))return e.toString();if(!l&&j.isBlob(e))throw new M(`Blob is not supported. Use a Buffer instead.`);if(j.isArrayBuffer(e)||j.isTypedArray(e)){if(l&&typeof s==`function`)return new s([e]);if(typeof Buffer<`u`)return Buffer.from(e);throw new M(`Blob is not supported. Use a Buffer instead.`,M.ERR_NOT_SUPPORT)}return e}function f(e){if(e>c)throw new M(`Object is too deeply nested (`+e+` levels). Max depth: `+c,M.ERR_FORM_DATA_DEPTH_EXCEEDED)}function p(e,t){if(c===1/0)return JSON.stringify(e);let n=[];return JSON.stringify(e,function(e,r){if(!j.isObject(r))return r;for(;n.length&&n[n.length-1]!==this;)n.pop();return n.push(r),f(t+n.length-1),r})}function m(e,n,i){let s=e;if(j.isReactNative(t)&&j.isReactNativeBlob(e))return t.append(Et(i,n,a),d(e)),!1;if(e&&!i&&typeof e==`object`){if(j.endsWith(n,`{}`))n=r?n:n.slice(0,-2),e=p(e,1);else if(j.isArray(e)&&Dt(e)||(j.isFileList(e)||j.endsWith(n,`[]`))&&(s=j.toArray(e)))return n=Tt(n),s.forEach(function(e,r){!(j.isUndefined(e)||e===null)&&t.append(o===!0?Et([n],r,a):o===null?n:n+`[]`,d(e))}),!1}return wt(e)?!0:(t.append(Et(i,n,a),d(e)),!1)}let h=Object.assign(Ot,{defaultVisitor:m,convertValue:d,isVisitable:wt});function g(e,n,r=0){if(!j.isUndefined(e)){if(f(r),u.indexOf(e)!==-1)throw Error(`Circular reference detected in `+n.join(`.`));u.push(e),j.forEach(e,function(e,a){(!(j.isUndefined(e)||e===null)&&i.call(t,e,j.isString(a)?a.trim():a,n,h))===!0&&g(e,n?n.concat(a):[a],r+1)}),u.pop()}}if(!j.isObject(e))throw TypeError(`data must be an object`);return g(e),t}function At(e){let t={"!":`%21`,"'":`%27`,"(":`%28`,")":`%29`,"~":`%7E`,"%20":`+`};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(e){return t[e]})}function jt(e,t){this._pairs=[],e&&kt(e,this,t)}var Mt=jt.prototype;Mt.append=function(e,t){this._pairs.push([e,t])},Mt.toString=function(e){let t=e?t=>e.call(this,t,At):At;return this._pairs.map(function(e){return t(e[0])+`=`+t(e[1])},``).join(`&`)};function Nt(e){return encodeURIComponent(e).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`).replace(/%20/g,`+`)}function Pt(e,t,n){if(!t)return e;e||=``;let r=j.isFunction(n)?{serialize:n}:n,i=j.getSafeProp(r,`encode`)||Nt,a=j.getSafeProp(r,`serialize`),o;if(o=a?a(t,r):j.isURLSearchParams(t)?t.toString():new jt(t,r).toString(i),o){let t=e.indexOf(`#`);t!==-1&&(e=e.slice(0,t)),e+=(e.indexOf(`?`)===-1?`?`:`&`)+o}return e}var Ft=class{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&=[]}forEach(e){j.forEach(this.handlers,function(t){t!==null&&e(t)})}},It={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},Lt={isBrowser:!0,classes:{URLSearchParams:typeof URLSearchParams<`u`?URLSearchParams:jt,FormData:typeof FormData<`u`?FormData:null,Blob:typeof Blob<`u`?Blob:null},protocols:[`http`,`https`,`file`,`blob`,`url`,`data`]},Rt=s({hasBrowserEnv:()=>zt,hasStandardBrowserEnv:()=>Vt,hasStandardBrowserWebWorkerEnv:()=>Ht,navigator:()=>Bt,origin:()=>Ut}),zt=typeof window<`u`&&typeof document<`u`,Bt=typeof navigator==`object`&&navigator||void 0,Vt=zt&&(!Bt||[`ReactNative`,`NativeScript`,`NS`].indexOf(Bt.product)<0),Ht=typeof WorkerGlobalScope<`u`&&self instanceof WorkerGlobalScope&&typeof self.importScripts==`function`,Ut=zt&&window.location.href||`http://localhost`,N={...Rt,...Lt};function Wt(e,t){return kt(e,new N.classes.URLSearchParams,{visitor:function(e,t,n,r){return N.isNode&&j.isBuffer(e)?(this.append(t,e.toString(`base64`)),!1):r.defaultVisitor.apply(this,arguments)},...t})}var Gt=100;function Kt(e){if(e>Gt)throw new M(`FormData field is too deeply nested (`+e+` levels). Max depth: `+Gt,M.ERR_FORM_DATA_DEPTH_EXCEEDED)}function qt(e){let t=[],n=/\w+|\[(\w*)]/g,r;for(;(r=n.exec(e))!==null;)Kt(t.length),t.push(r[0]===`[]`?``:r[1]||r[0]);return t}function Jt(e){let t={},n=Object.keys(e),r,i=n.length,a;for(r=0;r<i;r++)a=n[r],t[a]=e[a];return t}function Yt(e){function t(e,n,r,i){Kt(i);let a=e[i++];if(a===`__proto__`)return!0;let o=Number.isFinite(+a),s=i>=e.length;return a=!a&&j.isArray(r)?r.length:a,s?(j.hasOwnProp(r,a)?r[a]=j.isArray(r[a])?r[a].concat(n):[r[a],n]:r[a]=n,!o):((!j.hasOwnProp(r,a)||!j.isObject(r[a]))&&(r[a]=[]),t(e,n,r[a],i)&&j.isArray(r[a])&&(r[a]=Jt(r[a])),!o)}if(j.isFormData(e)&&j.isFunction(e.entries)){let n={};return j.forEachEntry(e,(e,r)=>{t(qt(e),r,n,0)}),n}return null}var Xt=(e,t)=>e!=null&&j.hasOwnProp(e,t)?e[t]:void 0;function Zt(e,t,n){if(j.isString(e))try{return(t||JSON.parse)(e),j.trim(e)}catch(e){if(e.name!==`SyntaxError`)throw e}return(n||JSON.stringify)(e)}var Qt={transitional:It,adapter:[`xhr`,`http`,`fetch`],transformRequest:[function(e,t){let n=t.getContentType()||``,r=n.indexOf(`application/json`)>-1,i=j.isObject(e);if(i&&j.isHTMLForm(e)&&(e=new FormData(e)),j.isFormData(e))return r?JSON.stringify(Yt(e)):e;if(j.isArrayBuffer(e)||j.isBuffer(e)||j.isStream(e)||j.isFile(e)||j.isBlob(e)||j.isReadableStream(e))return e;if(j.isArrayBufferView(e))return e.buffer;if(j.isURLSearchParams(e))return t.setContentType(`application/x-www-form-urlencoded;charset=utf-8`,!1),e.toString();let a;if(i){let t=Xt(this,`formSerializer`);if(n.indexOf(`application/x-www-form-urlencoded`)>-1)return Wt(e,t).toString();if((a=j.isFileList(e))||n.indexOf(`multipart/form-data`)>-1){let n=Xt(this,`env`),r=n&&n.FormData;return kt(a?{"files[]":e}:e,r&&new r,t)}}return i||r?(t.setContentType(`application/json`,!1),Zt(e)):e}],transformResponse:[function(e){let t=Xt(this,`transitional`)||Qt.transitional,n=t&&t.forcedJSONParsing,r=Xt(this,`responseType`),i=r===`json`;if(j.isResponse(e)||j.isReadableStream(e))return e;if(e&&j.isString(e)&&(n&&!r||i)){let n=!(t&&t.silentJSONParsing)&&i;try{return JSON.parse(e,Xt(this,`parseReviver`))}catch(e){if(n)throw e.name===`SyntaxError`?M.from(e,M.ERR_BAD_RESPONSE,this,null,Xt(this,`response`)):e}}return e}],timeout:0,xsrfCookieName:`XSRF-TOKEN`,xsrfHeaderName:`X-XSRF-TOKEN`,maxContentLength:-1,maxBodyLength:-1,env:{FormData:N.classes.FormData,Blob:N.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:`application/json, text/plain, */*`,"Content-Type":void 0}}};j.forEach([`delete`,`get`,`head`,`post`,`put`,`patch`,`query`],e=>{Qt.headers[e]={}});function $t(e,t){let n=this||Qt,r=t||n,i=bt.from(r.headers),a=r.data;return j.forEach(e,function(e){a=e.call(n,a,i.normalize(),t?t.status:void 0)}),i.normalize(),a}function en(e){return!!(e&&e.__CANCEL__)}var tn=class extends M{constructor(e,t,n){super(e??`canceled`,M.ERR_CANCELED,t,n),this.name=`CanceledError`,this.__CANCEL__=!0}};function nn(e,t,n){let r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new M(`Request failed with status code `+n.status,n.status>=400&&n.status<500?M.ERR_BAD_REQUEST:M.ERR_BAD_RESPONSE,n.config,n.request,n))}function rn(e){let t=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return t&&t[1]||``}function an(e,t){e||=10;let n=Array(e),r=Array(e),i=0,a=0,o;return t=t===void 0?1e3:t,function(s){let c=Date.now(),l=r[a];o||=c,n[i]=s,r[i]=c;let u=a,d=0;for(;u!==i;)d+=n[u++],u%=e;if(i=(i+1)%e,i===a&&(a=(a+1)%e),c-o<t)return;let f=l&&c-l;return f?Math.round(d*1e3/f):void 0}}function on(e,t){let n=0,r=1e3/t,i,a,o=(t,r=Date.now())=>{n=r,i=null,a&&=(clearTimeout(a),null),e(...t)};return[(...e)=>{let t=Date.now(),s=t-n;s>=r?o(e,t):(i=e,a||=setTimeout(()=>{a=null,o(i)},r-s))},()=>i&&o(i)]}var sn=(e,t,n=3)=>{let r=0,i=an(50,250);return on(n=>{if(!n||typeof n.loaded!=`number`)return;let a=n.loaded,o=n.lengthComputable?n.total:void 0,s=o==null?a:Math.min(a,o),c=Math.max(0,s-r),l=i(c);r=Math.max(r,s),e({loaded:s,total:o,progress:o?s/o:void 0,bytes:c,rate:l||void 0,estimated:l&&o?(o-s)/l:void 0,event:n,lengthComputable:o!=null,[t?`download`:`upload`]:!0})},n)},cn=(e,t)=>{let n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},ln=e=>(...t)=>j.asap(()=>e(...t)),un=N.hasStandardBrowserEnv?((e,t)=>n=>(n=new URL(n,N.origin),e.protocol===n.protocol&&e.host===n.host&&(t||e.port===n.port)))(new URL(N.origin),N.navigator&&/(msie|trident)/i.test(N.navigator.userAgent)):()=>!0,dn=N.hasStandardBrowserEnv?{write(e,t,n,r,i,a,o){if(typeof document>`u`)return;let s=[`${e}=${encodeURIComponent(t)}`];j.isNumber(n)&&s.push(`expires=${new Date(n).toUTCString()}`),j.isString(r)&&s.push(`path=${r}`),j.isString(i)&&s.push(`domain=${i}`),a===!0&&s.push(`secure`),j.isString(o)&&s.push(`SameSite=${o}`),document.cookie=s.join(`; `)},read(e){if(typeof document>`u`)return null;let t=document.cookie.split(`;`);for(let n=0;n<t.length;n++){let r=t[n].replace(/^\s+/,``),i=r.indexOf(`=`);if(i!==-1&&r.slice(0,i)===e)try{return decodeURIComponent(r.slice(i+1))}catch{return r.slice(i+1)}}return null},remove(e){this.write(e,``,Date.now()-864e5,`/`)}}:{write(){},read(){return null},remove(){}};function fn(e){return typeof e==`string`&&/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function pn(e,t){return t?e.replace(/\/?\/$/,``)+`/`+t.replace(/^\/+/,``):e}var mn=/^https?:(?!\/\/)/i,hn=/[\t\n\r]/g;function gn(e){let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return e.slice(t)}function _n(e){return gn(e).replace(hn,``)}function vn(e,t){if(typeof e==`string`&&mn.test(_n(e)))throw new M(`Invalid URL: missing "//" after protocol`,M.ERR_INVALID_URL,t)}function yn(e,t,n,r){vn(t,r);let i=!fn(t);return e&&(i||n===!1)?(vn(e,r),pn(e,t)):t}var bn=e=>e instanceof bt?{...e}:e;function xn(e,t){e||={},t||={};let n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(e,t,n,r){return j.isPlainObject(e)&&j.isPlainObject(t)?j.merge.call({caseless:r},e,t):j.isPlainObject(t)?j.merge({},t):j.isArray(t)?t.slice():t}function i(e,t,n,i){if(!j.isUndefined(t))return r(e,t,n,i);if(!j.isUndefined(e))return r(void 0,e,n,i)}function a(e,t){if(!j.isUndefined(t))return r(void 0,t)}function o(e,t){if(!j.isUndefined(t))return r(void 0,t);if(!j.isUndefined(e))return r(void 0,e)}function s(n){let r=j.hasOwnProp(t,`transitional`)?t.transitional:void 0;if(!j.isUndefined(r))if(j.isPlainObject(r)){if(j.hasOwnProp(r,n))return r[n]}else return;let i=j.hasOwnProp(e,`transitional`)?e.transitional:void 0;if(j.isPlainObject(i)&&j.hasOwnProp(i,n))return i[n]}function c(n,i,a){if(j.hasOwnProp(t,a))return r(n,i);if(j.hasOwnProp(e,a))return r(void 0,n)}let l={url:a,method:a,data:a,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,allowedSocketPaths:o,responseEncoding:o,validateStatus:c,headers:(e,t,n)=>i(bn(e),bn(t),n,!0)};return j.forEach(Object.keys({...e,...t}),function(r){if(r===`__proto__`||r===`constructor`||r===`prototype`)return;let a=j.hasOwnProp(l,r)?l[r]:i,o=a(j.hasOwnProp(e,r)?e[r]:void 0,j.hasOwnProp(t,r)?t[r]:void 0,r);j.isUndefined(o)&&a!==c||(n[r]=o)}),j.hasOwnProp(t,`validateStatus`)&&j.isUndefined(t.validateStatus)&&s(`validateStatusUndefinedResolves`)===!1&&(j.hasOwnProp(e,`validateStatus`)?n.validateStatus=r(void 0,e.validateStatus):delete n.validateStatus),n}var Sn=[`content-type`,`content-length`];function Cn(e,t,n){if(n!==`content-only`){e.set(t);return}Object.entries(t||{}).forEach(([t,n])=>{Sn.includes(t.toLowerCase())&&e.set(t,n)})}var wn=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16)));function Tn(e){let t=xn({},e),n=e=>j.hasOwnProp(t,e)?t[e]:void 0,r=n(`data`),i=n(`withXSRFToken`),a=n(`xsrfHeaderName`),o=n(`xsrfCookieName`),s=n(`headers`),c=n(`auth`),l=n(`baseURL`),u=n(`allowAbsoluteUrls`),d=n(`url`);if(t.headers=s=bt.from(s),t.url=Pt(yn(l,d,u,t),n(`params`),n(`paramsSerializer`)),c){let t=j.getSafeProp(c,`username`)||``,n=j.getSafeProp(c,`password`)||``;try{s.set(`Authorization`,`Basic `+btoa(t+`:`+(n?wn(n):``)))}catch(t){throw M.from(t,M.ERR_BAD_OPTION_VALUE,e)}}if(j.isFormData(r)&&(N.hasStandardBrowserEnv||N.hasStandardBrowserWebWorkerEnv||j.isReactNative(r)?s.setContentType(void 0):j.isFunction(r.getHeaders)&&Cn(s,r.getHeaders(),n(`formDataHeaderPolicy`))),N.hasStandardBrowserEnv&&(j.isFunction(i)&&(i=i(t)),i===!0||i==null&&un(t.url))){let e=a&&o&&dn.read(o);e&&s.set(a,e)}return t}var En=typeof XMLHttpRequest<`u`&&function(e){return new Promise(function(t,n){let r=Tn(e),i=r.data,a=bt.from(r.headers).normalize(),{responseType:o,onUploadProgress:s,onDownloadProgress:c}=r,l,u,d,f,p;function m(){f&&f(),p&&p(),r.cancelToken&&r.cancelToken.unsubscribe(l),r.signal&&r.signal.removeEventListener(`abort`,l)}let h=new XMLHttpRequest;h.open(r.method.toUpperCase(),r.url,!0),h.timeout=r.timeout;function g(){if(!h)return;let r=bt.from(`getAllResponseHeaders`in h&&h.getAllResponseHeaders());nn(function(e){t(e),m()},function(e){n(e),m()},{data:!o||o===`text`||o===`json`?h.responseText:h.response,status:h.status,statusText:h.statusText,headers:r,config:e,request:h}),h=null}`onloadend`in h?h.onloadend=g:h.onreadystatechange=function(){!h||h.readyState!==4||h.status===0&&!(h.responseURL&&h.responseURL.startsWith(`file:`))||setTimeout(g)},h.onabort=function(){h&&=(n(new M(`Request aborted`,M.ECONNABORTED,e,h)),m(),null)},h.onerror=function(t){let r=new M(t&&t.message?t.message:`Network Error`,M.ERR_NETWORK,e,h);r.event=t||null,n(r),m(),h=null},h.ontimeout=function(){let t=r.timeout?`timeout of `+r.timeout+`ms exceeded`:`timeout exceeded`,i=r.transitional||It;r.timeoutErrorMessage&&(t=r.timeoutErrorMessage),n(new M(t,i.clarifyTimeoutError?M.ETIMEDOUT:M.ECONNABORTED,e,h)),m(),h=null},i===void 0&&a.setContentType(null),`setRequestHeader`in h&&j.forEach(dt(a),function(e,t){h.setRequestHeader(t,e)}),j.isUndefined(r.withCredentials)||(h.withCredentials=!!r.withCredentials),o&&o!==`json`&&(h.responseType=r.responseType),c&&([d,p]=sn(c,!0),h.addEventListener(`progress`,d)),s&&h.upload&&([u,f]=sn(s),h.upload.addEventListener(`progress`,u),h.upload.addEventListener(`loadend`,f)),(r.cancelToken||r.signal)&&(l=t=>{h&&=(n(!t||t.type?new tn(null,e,h):t),h.abort(),m(),null)},r.cancelToken&&r.cancelToken.subscribe(l),r.signal&&(r.signal.aborted?l():r.signal.addEventListener(`abort`,l)));let _=rn(r.url);if(_&&!N.protocols.includes(_)){n(new M(`Unsupported protocol `+_+`:`,M.ERR_BAD_REQUEST,e)),m();return}h.send(i||null)})},Dn=(e,t)=>{if(e=e?e.filter(Boolean):[],!t&&!e.length)return;let n=new AbortController,r=!1,i=function(e){if(!r){r=!0,o();let t=e instanceof Error?e:this.reason;n.abort(t instanceof M?t:new tn(t instanceof Error?t.message:t))}},a=t&&setTimeout(()=>{a=null,i(new M(`timeout of ${t}ms exceeded`,M.ETIMEDOUT))},t),o=()=>{e&&=(a&&clearTimeout(a),a=null,e.forEach(e=>{e.unsubscribe?e.unsubscribe(i):e.removeEventListener(`abort`,i)}),null)};e.forEach(e=>e.addEventListener(`abort`,i,{once:!0}));let{signal:s}=n;return s.unsubscribe=()=>j.asap(o),s},On=function*(e,t){let n=e.byteLength;if(!t||n<t){yield e;return}let r=0,i;for(;r<n;)i=r+t,yield e.slice(r,i),r=i},kn=async function*(e,t){for await(let n of An(e))yield*On(n,t)},An=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}let t=e.getReader();try{for(;;){let{done:e,value:n}=await t.read();if(e)break;yield n}}finally{await t.cancel()}},jn=(e,t,n,r)=>{let i=kn(e,t),a=0,o,s=e=>{o||(o=!0,r&&r(e))};return new ReadableStream({async pull(e){try{let{done:t,value:r}=await i.next();if(t){s(),e.close();return}let o=r.byteLength;n&&n(a+=o),e.enqueue(new Uint8Array(r))}catch(e){throw s(e),e}},cancel(e){return s(e),i.return()}},{highWaterMark:2})},Mn=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,Nn=(e,t,n)=>t+2<n&&Mn(e.charCodeAt(t+1))&&Mn(e.charCodeAt(t+2));function Pn(e){if(!e||typeof e!=`string`||!e.startsWith(`data:`))return 0;let t=e.indexOf(`,`);if(t<0)return 0;let n=e.slice(5,t),r=e.slice(t+1);if(/;base64/i.test(n)){let e=r.length,t=r.length;for(let n=0;n<t;n++)if(r.charCodeAt(n)===37&&n+2<t){let t=r.charCodeAt(n+1),i=r.charCodeAt(n+2);Mn(t)&&Mn(i)&&(e-=2,n+=2)}let n=0,i=t-1,a=e=>e>=2&&r.charCodeAt(e-2)===37&&r.charCodeAt(e-1)===51&&(r.charCodeAt(e)===68||r.charCodeAt(e)===100);i>=0&&(r.charCodeAt(i)===61?(n++,i--):a(i)&&(n++,i-=3)),n===1&&i>=0&&(r.charCodeAt(i)===61||a(i))&&n++;let o=Math.floor(e/4)*3-(n||0);return o>0?o:0}let i=0;for(let e=0,t=r.length;e<t;e++){let n=r.charCodeAt(e);if(n===37&&Nn(r,e,t))i+=1,e+=2;else if(n<128)i+=1;else if(n<2048)i+=2;else if(n>=55296&&n<=56319&&e+1<t){let t=r.charCodeAt(e+1);t>=56320&&t<=57343?(i+=4,e++):i+=3}else i+=3}return i}var Fn=`1.18.1`,In=64*1024,{isFunction:Ln}=j,Rn=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),zn=e=>{if(!j.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},Bn=(e,...t)=>{try{return!!e(...t)}catch{return!1}},Vn=e=>{let t=e.indexOf(`://`),n=e;return t!==-1&&(n=n.slice(t+3)),n.includes(`@`)||n.includes(`:`)},Hn=e=>{let t=j.global!==void 0&&j.global!==null?j.global:globalThis,{ReadableStream:n,TextEncoder:r}=t;e=j.merge.call({skipUndefined:!0},{Request:t.Request,Response:t.Response},e);let{fetch:i,Request:a,Response:o}=e,s=i?Ln(i):typeof fetch==`function`,c=Ln(a),l=Ln(o);if(!s)return!1;let u=s&&Ln(n),d=s&&(typeof r==`function`?(e=>t=>e.encode(t))(new r):async e=>new Uint8Array(await new a(e).arrayBuffer())),f=c&&u&&Bn(()=>{let e=!1,t=new a(N.origin,{body:new n,method:`POST`,get duplex(){return e=!0,`half`}}),r=t.headers.has(`Content-Type`);return t.body!=null&&t.body.cancel(),e&&!r}),p=l&&u&&Bn(()=>j.isReadableStream(new o(``).body)),m={stream:p&&(e=>e.body)};s&&[`text`,`arrayBuffer`,`blob`,`formData`,`stream`].forEach(e=>{!m[e]&&(m[e]=(t,n)=>{let r=t&&t[e];if(r)return r.call(t);throw new M(`Response type '${e}' is not supported`,M.ERR_NOT_SUPPORT,n)})});let h=async e=>{if(e==null)return 0;if(j.isBlob(e))return e.size;if(j.isSpecCompliantForm(e))return(await new a(N.origin,{method:`POST`,body:e}).arrayBuffer()).byteLength;if(j.isArrayBufferView(e)||j.isArrayBuffer(e))return e.byteLength;if(j.isURLSearchParams(e)&&(e+=``),j.isString(e))return(await d(e)).byteLength},g=async(e,t)=>j.toFiniteNumber(e.getContentLength())??h(t);return async e=>{let{url:t,method:n,data:s,signal:l,cancelToken:d,timeout:_,onDownloadProgress:v,onUploadProgress:y,responseType:b,headers:x,withCredentials:S=`same-origin`,fetchOptions:C,maxContentLength:w,maxBodyLength:ee}=Tn(e),te=j.isNumber(w)&&w>-1,T=j.isNumber(ee)&&ee>-1,E=t=>j.hasOwnProp(e,t)?e[t]:void 0,ne=i||fetch;b=b?(b+``).toLowerCase():`text`;let re=Dn([l,d&&d.toAbortSignal()],_),D=null,ie=re&&re.unsubscribe&&(()=>{re.unsubscribe()}),ae,oe=null,se=()=>new M(`Request body larger than maxBodyLength limit`,M.ERR_BAD_REQUEST,e,D);try{let i,l=E(`auth`);if(l&&(i={username:j.getSafeProp(l,`username`)||``,password:j.getSafeProp(l,`password`)||``}),Vn(t)){let e=new URL(t,N.origin);!i&&(e.username||e.password)&&(i={username:zn(e.username),password:zn(e.password)}),(e.username||e.password)&&(e.username=``,e.password=``,t=e.href)}if(i&&(x.delete(`authorization`),x.set(`Authorization`,`Basic `+btoa(Rn((i.username||``)+`:`+(i.password||``))))),te&&typeof t==`string`&&t.startsWith(`data:`)&&Pn(t)>w)throw new M(`maxContentLength size of `+w+` exceeded`,M.ERR_BAD_RESPONSE,e,D);if(T&&n!==`get`&&n!==`head`){let e=await h(s);if(typeof e==`number`&&isFinite(e)&&(ae=e,e>ee))throw se()}let d=T&&(j.isReadableStream(s)||j.isStream(s)),_=(e,t,n)=>jn(e,In,e=>{if(T&&e>ee)throw oe=se();t&&t(e)},n);if(f&&n!==`get`&&n!==`head`&&(y||d)){if(ae??=await g(x,s),ae!==0||d){let e=new a(t,{method:`POST`,body:s,duplex:`half`}),n;if(j.isFormData(s)&&(n=e.headers.get(`content-type`))&&x.setContentType(n),e.body){let[t,n]=y&&cn(ae,sn(ln(y)))||[];s=_(e.body,t,n)}}}else if(d&&!c&&u&&n!==`get`&&n!==`head`)s=_(s);else if(d&&c&&!f&&n!==`get`&&n!==`head`)throw new M(`Stream request bodies are not supported by the current fetch implementation`,M.ERR_NOT_SUPPORT,e,D);j.isString(S)||(S=S?`include`:`omit`);let O=c&&`credentials`in a.prototype;if(j.isFormData(s)){let e=x.getContentType();e&&/^multipart\/form-data/i.test(e)&&!/boundary=/i.test(e)&&x.delete(`content-type`)}x.set(`User-Agent`,`axios/`+Fn,!1);let k={...C,signal:re,method:n.toUpperCase(),headers:dt(x.normalize()),body:s,duplex:`half`,credentials:O?S:void 0};D=c&&new a(t,k);let ce=await(c?ne(D,C):ne(t,k)),le=bt.from(ce.headers);if(te){let t=j.toFiniteNumber(le.getContentLength());if(t!=null&&t>w)throw new M(`maxContentLength size of `+w+` exceeded`,M.ERR_BAD_RESPONSE,e,D)}let ue=p&&(b===`stream`||b===`response`);if(p&&ce.body&&(v||te||ue&&ie)){let t={};[`status`,`statusText`,`headers`].forEach(e=>{t[e]=ce[e]});let n=j.toFiniteNumber(le.getContentLength()),[r,i]=v&&cn(n,sn(ln(v),!0))||[],a=0;ce=new o(jn(ce.body,In,t=>{if(te&&(a=t,a>w))throw new M(`maxContentLength size of `+w+` exceeded`,M.ERR_BAD_RESPONSE,e,D);r&&r(t)},()=>{i&&i(),ie&&ie()}),t)}b||=`text`;let de=await m[j.findKey(m,b)||`text`](ce,e);if(te&&!p&&!ue){let t;if(de!=null&&(typeof de.byteLength==`number`?t=de.byteLength:typeof de.size==`number`?t=de.size:typeof de==`string`&&(t=typeof r==`function`?new r().encode(de).byteLength:de.length)),typeof t==`number`&&t>w)throw new M(`maxContentLength size of `+w+` exceeded`,M.ERR_BAD_RESPONSE,e,D)}return!ue&&ie&&ie(),await new Promise((t,n)=>{nn(t,n,{data:de,headers:bt.from(ce.headers),status:ce.status,statusText:ce.statusText,config:e,request:D})})}catch(t){if(ie&&ie(),re&&re.aborted&&re.reason instanceof M){let n=re.reason;throw n.config=e,D&&(n.request=D),t!==n&&Object.defineProperty(n,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),n}if(oe)throw D&&!oe.request&&(oe.request=D),oe;if(t instanceof M)throw D&&!t.request&&(t.request=D),t;if(t&&t.name===`TypeError`&&/Load failed|fetch/i.test(t.message)){let n=new M(`Network Error`,M.ERR_NETWORK,e,D,t&&t.response);throw Object.defineProperty(n,"cause",{__proto__:null,value:t.cause||t,writable:!0,enumerable:!1,configurable:!0}),n}throw M.from(t,t&&t.code,e,D,t&&t.response)}}},Un=new Map,Wn=e=>{let t=e&&e.env||{},{fetch:n,Request:r,Response:i}=t,a=[r,i,n],o=a.length,s,c,l=Un;for(;o--;)s=a[o],c=l.get(s),c===void 0&&l.set(s,c=o?new Map:Hn(t)),l=c;return c};Wn();var Gn={http:null,xhr:En,fetch:{get:Wn}};j.forEach(Gn,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:t})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:t})}});var Kn=e=>`- ${e}`,qn=e=>j.isFunction(e)||e===null||e===!1;function Jn(e,t){e=j.isArray(e)?e:[e];let{length:n}=e,r,i,a={};for(let o=0;o<n;o++){r=e[o];let n;if(i=r,!qn(r)&&(i=Gn[(n=String(r)).toLowerCase()],i===void 0))throw new M(`Unknown adapter '${n}'`);if(i&&(j.isFunction(i)||(i=i.get(t))))break;a[n||`#`+o]=i}if(!i){let e=Object.entries(a).map(([e,t])=>`adapter ${e} `+(t===!1?`is not supported by the environment`:`is not available in the build`));throw new M(`There is no suitable adapter to dispatch the request `+(n?e.length>1?`since :
`+e.map(Kn).join(`
`):` `+Kn(e[0]):`as no adapter specified`),M.ERR_NOT_SUPPORT)}return i}var Yn={getAdapter:Jn,adapters:Gn};function Xn(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new tn(null,e)}function Zn(e){return Xn(e),e.headers=bt.from(e.headers),e.data=$t.call(e,e.transformRequest),[`post`,`put`,`patch`].indexOf(e.method)!==-1&&e.headers.setContentType(`application/x-www-form-urlencoded`,!1),Yn.getAdapter(e.adapter||Qt.adapter,e)(e).then(function(t){Xn(e),e.response=t;try{t.data=$t.call(e,e.transformResponse,t)}finally{delete e.response}return t.headers=bt.from(t.headers),t},function(t){if(!en(t)&&(Xn(e),t&&t.response)){e.response=t.response;try{t.response.data=$t.call(e,e.transformResponse,t.response)}finally{delete e.response}t.response.headers=bt.from(t.response.headers)}return Promise.reject(t)})}var Qn={};[`object`,`boolean`,`number`,`function`,`string`,`symbol`].forEach((e,t)=>{Qn[e]=function(n){return typeof n===e||`a`+(t<1?`n `:` `)+e}});var $n={};Qn.transitional=function(e,t,n){function r(e,t){return`[Axios v`+Fn+`] Transitional option '`+e+`'`+t+(n?`. `+n:``)}return(n,i,a)=>{if(e===!1)throw new M(r(i,` has been removed`+(t?` in `+t:``)),M.ERR_DEPRECATED);return t&&!$n[i]&&($n[i]=!0,console.warn(r(i,` has been deprecated since v`+t+` and will be removed in the near future`))),!e||e(n,i,a)}},Qn.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function er(e,t,n){if(typeof e!=`object`||!e)throw new M(`options must be an object`,M.ERR_BAD_OPTION_VALUE);let r=Object.keys(e),i=r.length;for(;i-->0;){let a=r[i],o=Object.prototype.hasOwnProperty.call(t,a)?t[a]:void 0;if(o){let t=e[a],n=t===void 0||o(t,a,e);if(n!==!0)throw new M(`option `+a+` must be `+n,M.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new M(`Unknown option `+a,M.ERR_BAD_OPTION)}}var tr={assertOptions:er,validators:Qn},nr=tr.validators,rr=class{constructor(e){this.defaults=e||{},this.interceptors={request:new Ft,response:new Ft}}async request(e,t){try{return await this._request(e,t)}catch(e){if(e instanceof Error){let t={};Error.captureStackTrace?Error.captureStackTrace(t):t=Error();let n=(()=>{if(!t.stack)return``;let e=t.stack.indexOf(`
`);return e===-1?``:t.stack.slice(e+1)})();try{if(!e.stack)e.stack=n;else if(n){let t=n.indexOf(`
`),r=t===-1?-1:n.indexOf(`
`,t+1),i=r===-1?``:n.slice(r+1);String(e.stack).endsWith(i)||(e.stack+=`
`+n)}}catch{}}throw e}}_request(e,t){typeof e==`string`?(t||={},t.url=e):t=e||{},t=xn(this.defaults,t);let{transitional:n,paramsSerializer:r,headers:i}=t;n!==void 0&&tr.assertOptions(n,{silentJSONParsing:nr.transitional(nr.boolean),forcedJSONParsing:nr.transitional(nr.boolean),clarifyTimeoutError:nr.transitional(nr.boolean),legacyInterceptorReqResOrdering:nr.transitional(nr.boolean),advertiseZstdAcceptEncoding:nr.transitional(nr.boolean),validateStatusUndefinedResolves:nr.transitional(nr.boolean)},!1),r!=null&&(j.isFunction(r)?t.paramsSerializer={serialize:r}:tr.assertOptions(r,{encode:nr.function,serialize:nr.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls===void 0?t.allowAbsoluteUrls=!0:t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls),tr.assertOptions(t,{baseUrl:nr.spelling(`baseURL`),withXsrfToken:nr.spelling(`withXSRFToken`)},!0),t.method=(t.method||this.defaults.method||`get`).toLowerCase();let a=i&&j.merge(i.common,i[t.method]);i&&j.forEach([`delete`,`get`,`head`,`post`,`put`,`patch`,`query`,`common`],e=>{delete i[e]}),t.headers=bt.concat(a,i);let o=[],s=!0;this.interceptors.request.forEach(function(e){if(typeof e.runWhen==`function`&&e.runWhen(t)===!1)return;s&&=e.synchronous;let n=t.transitional||It;n&&n.legacyInterceptorReqResOrdering?o.unshift(e.fulfilled,e.rejected):o.push(e.fulfilled,e.rejected)});let c=[];this.interceptors.response.forEach(function(e){c.push(e.fulfilled,e.rejected)});let l,u=0,d;if(!s){let e=[Zn.bind(this),void 0];for(e.unshift(...o),e.push(...c),d=e.length,l=Promise.resolve(t);u<d;)l=l.then(e[u++],e[u++]);return l}d=o.length;let f=t;for(;u<d;){let e=o[u++],t=o[u++];try{f=e(f)}catch(e){t.call(this,e);break}}try{l=Zn.call(this,f)}catch(e){return Promise.reject(e)}for(u=0,d=c.length;u<d;)l=l.then(c[u++],c[u++]);return l}getUri(e){return e=xn(this.defaults,e),Pt(yn(e.baseURL,e.url,e.allowAbsoluteUrls,e),e.params,e.paramsSerializer)}};j.forEach([`delete`,`get`,`head`,`options`],function(e){rr.prototype[e]=function(t,n){return this.request(xn(n||{},{method:e,url:t,data:n&&j.hasOwnProp(n,`data`)?n.data:void 0}))}}),j.forEach([`post`,`put`,`patch`,`query`],function(e){function t(t){return function(n,r,i){return this.request(xn(i||{},{method:e,headers:t?{"Content-Type":`multipart/form-data`}:{},url:n,data:r}))}}rr.prototype[e]=t(),e!==`query`&&(rr.prototype[e+`Form`]=t(!0))});var ir=class e{constructor(e){if(typeof e!=`function`)throw TypeError(`executor must be a function.`);let t;this.promise=new Promise(function(e){t=e});let n=this;this.promise.then(e=>{if(!n._listeners)return;let t=n._listeners.length;for(;t-->0;)n._listeners[t](e);n._listeners=null}),this.promise.then=e=>{let t,r=new Promise(e=>{n.subscribe(e),t=e}).then(e);return r.cancel=function(){n.unsubscribe(t)},r},e(function(e,r,i){n.reason||(n.reason=new tn(e,r,i),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;let t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){let e=new AbortController,t=t=>{e.abort(t)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let t;return{token:new e(function(e){t=e}),cancel:t}}};function ar(e){return function(t){return e.apply(null,t)}}function or(e){return j.isObject(e)&&e.isAxiosError===!0}var sr={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(sr).forEach(([e,t])=>{sr[t]=e});function cr(e){let t=new rr(e),n=v(rr.prototype.request,t);return j.extend(n,rr.prototype,t,{allOwnKeys:!0}),j.extend(n,t,null,{allOwnKeys:!0}),n.create=function(t){return cr(xn(e,t))},n}var P=cr(Qt);P.Axios=rr,P.CanceledError=tn,P.CancelToken=ir,P.isCancel=en,P.VERSION=Fn,P.toFormData=kt,P.AxiosError=M,P.Cancel=P.CanceledError,P.all=function(e){return Promise.all(e)},P.spread=ar,P.isAxiosError=or,P.mergeConfig=xn,P.AxiosHeaders=bt,P.formToJSON=e=>Yt(j.isHTMLForm(e)?new FormData(e):e),P.getAdapter=Yn.getAdapter,P.HttpStatusCode=sr,P.default=P;var F=l(d(),1),lr=_(),ur=`modulepreload`,dr=function(e){return`/`+e},fr={},pr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=dr(t,n),t=s(t),t in fr)return;fr[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:ur,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},mr=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,hr=/^[\\/]{2}/;function gr(e,t){return t+e.replace(/\\/g,`/`)}var _r=`popstate`;function vr(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function yr(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return Cr(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:wr(t)}return Er(t,n,null,e)}function I(e,t){if(e===!1||e==null)throw Error(t)}function br(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function xr(){return Math.random().toString(36).substring(2,10)}function Sr(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function Cr(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?Tr(t):t,state:n,key:t&&t.key||r||xr(),mask:i}}function wr({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function Tr(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function Er(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=vr(e)?e:Cr(h.location,e,t);n&&n(r,e),l=u()+1;let d=Sr(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=vr(e)?e:Cr(h.location,e,t);n&&n(r,e),l=u();let i=Sr(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return Dr(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(_r,d),c=e,()=>{i.removeEventListener(_r,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function Dr(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),I(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:wr(t);return i=i.replace(/ $/,`%20`),!n&&hr.test(i)&&(i=r+i),new URL(i,r)}function Or(e,t,n=`/`){return kr(e,t,n,!1)}function kr(e,t,n,r,i){let a=Yr((typeof t==`string`?Tr(t):t).pathname||`/`,n);if(a==null)return null;let o=i??jr(e),s=null,c=Jr(a);for(let e=0;s==null&&e<o.length;++e)s=Wr(o[e],c,r);return s}function Ar(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function jr(e){let t=Mr(e);return Pr(t),t}function Mr(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;I(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=ri([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(I(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),Mr(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:Hr(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=qr(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of Nr(e.path))a(e,t,!0,n)}),t}function Nr(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=Nr(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function Pr(e){e.sort((e,t)=>e.score===t.score?Ur(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Fr=/^:[\w-]+$/,Ir=3,Lr=2,Rr=1,zr=10,Br=-2,Vr=e=>e===`*`;function Hr(e,t){let n=e.split(`/`),r=n.length;return n.some(Vr)&&(r+=Br),t&&(r+=Lr),n.filter(e=>!Vr(e)).reduce((e,t)=>e+(Fr.test(t)?Ir:t===``?Rr:zr),r)}function Ur(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Wr(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Kr(u,l,s.matcher,s.compiledParams):Gr(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Gr({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:ri([a,d.pathname]),pathnameBase:ai(ri([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=ri([a,d.pathnameBase]))}return o}function Gr(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=qr(e.path,e.caseSensitive,e.end);return Kr(e,t,n,r)}function Kr(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function qr(e,t=!1,n=!0){br(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Jr(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return br(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Yr(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Xr(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?Tr(e):e,a;return n?(n=ni(n),a=n.startsWith(`/`)?Zr(n.substring(1),`/`):Zr(n,t)):a=t,{pathname:a,search:oi(r),hash:si(i)}}function Zr(e,t){let n=ii(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Qr(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function $r(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ei(e){let t=$r(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function ti(e,t,n,r=!1){let i;typeof e==`string`?i=Tr(e):(i={...e},I(!i.pathname||!i.pathname.includes(`?`),Qr(`?`,`pathname`,`search`,i)),I(!i.pathname||!i.pathname.includes(`#`),Qr(`#`,`pathname`,`hash`,i)),I(!i.search||!i.search.includes(`#`),Qr(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Xr(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var ni=e=>e.replace(/[\\/]{2,}/g,`/`),ri=e=>ni(e.join(`/`)),ii=e=>e.replace(/\/+$/,``),ai=e=>ii(e).replace(/^\/*/,`/`),oi=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,si=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,ci=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function li(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function ui(e){return ri(e.map(e=>e.route.path).filter(Boolean))||`/`}var di=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function fi(e,t){let n=e;if(typeof n!=`string`||!mr.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(di)try{let e=new URL(window.location.href),r=hr.test(n)?new URL(gr(n,e.protocol)):new URL(n),a=Yr(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{br(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var pi=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(pi);var mi=[`GET`,...pi];new Set(mi);var hi=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function gi(e){try{return hi.includes(new URL(e).protocol)}catch{return!1}}var _i=F.createContext(null);_i.displayName=`DataRouter`;var vi=F.createContext(null);vi.displayName=`DataRouterState`;var yi=F.createContext(!1);function bi(){return F.useContext(yi)}var xi=F.createContext({isTransitioning:!1});xi.displayName=`ViewTransition`;var Si=F.createContext(new Map);Si.displayName=`Fetchers`;var Ci=F.createContext(null);Ci.displayName=`Await`;var wi=F.createContext(null);wi.displayName=`Navigation`;var Ti=F.createContext(null);Ti.displayName=`Location`;var Ei=F.createContext({outlet:null,matches:[],isDataRoute:!1});Ei.displayName=`Route`;var Di=F.createContext(null);Di.displayName=`RouteError`;var Oi=`REACT_ROUTER_ERROR`,ki=`REDIRECT`,Ai=`ROUTE_ERROR_RESPONSE`;function ji(e){if(e.startsWith(`${Oi}:${ki}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function Mi(e){if(e.startsWith(`${Oi}:${Ai}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new ci(t.status,t.statusText,t.data)}catch{}}function Ni(e,{relative:t}={}){I(Pi(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=F.useContext(wi),{hash:i,pathname:a,search:o}=Li(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:ri([n,a])),r.createHref({pathname:s,search:o,hash:i})}function Pi(){return F.useContext(Ti)!=null}function L(){return I(Pi(),`useLocation() may be used only in the context of a <Router> component.`),F.useContext(Ti).location}var R=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function z(e){F.useContext(wi).static||F.useLayoutEffect(e)}function Fi(){let{isDataRoute:e}=F.useContext(Ei);return e?na():Ii()}function Ii(){I(Pi(),`useNavigate() may be used only in the context of a <Router> component.`);let e=F.useContext(_i),{basename:t,navigator:n}=F.useContext(wi),{matches:r}=F.useContext(Ei),{pathname:i}=L(),a=JSON.stringify(ei(r)),o=F.useRef(!1);return z(()=>{o.current=!0}),F.useCallback((r,s={})=>{if(br(o.current,R),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=ti(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:ri([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}F.createContext(null);function Li(e,{relative:t}={}){let{matches:n}=F.useContext(Ei),{pathname:r}=L(),i=JSON.stringify(ei(n));return F.useMemo(()=>ti(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Ri(e,t){return zi(e,t)}function zi(e,t,n){I(Pi(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=F.useContext(wi),{matches:i}=F.useContext(Ei),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;ia(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=L(),d;if(t){let e=typeof t==`string`?Tr(t):t;I(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):Or(e,{pathname:p});br(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),br(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Ki(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:ri([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:ri([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?F.createElement(Ti.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Bi(){let e=ta(),t=li(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=F.createElement(F.Fragment,null,F.createElement(`p`,null,`💿 Hey developer 👋`),F.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,F.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,F.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),F.createElement(F.Fragment,null,F.createElement(`h2`,null,`Unexpected Application Error!`),F.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?F.createElement(`pre`,{style:i},n):null,o)}var Vi=F.createElement(Bi,null),Hi=class extends F.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=Mi(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:F.createElement(Ei.Provider,{value:this.props.routeContext},F.createElement(Di.Provider,{value:e,children:this.props.component}));return this.context?F.createElement(Wi,{error:e},t):t}};Hi.contextType=yi;var Ui=new WeakMap;function Wi({children:e,error:t}){let{basename:n}=F.useContext(wi);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=ji(t.digest);if(e){let r=Ui.get(t);if(r)throw r;let i=fi(e.location,n),a=i.absoluteURL||i.to;if(gi(a))throw Error(`Invalid redirect location`);if(di&&!Ui.get(t))if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw Ui.set(t,n),n}return F.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function Gi({routeContext:e,match:t,children:n}){let r=F.useContext(_i);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),F.createElement(Ei.Provider,{value:e},n)}function Ki(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);I(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:ui(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Vi,o&&(s<0&&c===0?(ia(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?F.createElement(n.route.Component,null):n.route.element?n.route.element:e,F.createElement(Gi,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?F.createElement(Hi,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function qi(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ji(e){let t=F.useContext(_i);return I(t,qi(e)),t}function Yi(e){let t=F.useContext(vi);return I(t,qi(e)),t}function Xi(e){let t=F.useContext(Ei);return I(t,qi(e)),t}function Zi(e){let t=Xi(e),n=t.matches[t.matches.length-1];return I(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Qi(){return Zi(`useRouteId`)}function $i(){let e=Yi(`useNavigation`);return F.useMemo(()=>{let{matches:t,historyAction:n,...r}=e.navigation;return r},[e.navigation])}function ea(){let{matches:e,loaderData:t}=Yi(`useMatches`);return F.useMemo(()=>e.map(e=>Ar(e,t)),[e,t])}function ta(){let e=F.useContext(Di),t=Yi(`useRouteError`),n=Zi(`useRouteError`);return e===void 0?t.errors?.[n]:e}function na(){let{router:e}=Ji(`useNavigate`),t=Zi(`useNavigate`),n=F.useRef(!1);return z(()=>{n.current=!0}),F.useCallback(async(r,i={})=>{br(n.current,R),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var ra={};function ia(e,t,n){!t&&!ra[e]&&(ra[e]=!0,br(!1,n))}F.memo(aa);function aa({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return zi(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function oa(e){I(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function sa({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){I(!Pi(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=F.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=Tr(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=F.useMemo(()=>{let e=Yr(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return br(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:F.createElement(wi.Provider,{value:c},F.createElement(Ti.Provider,{children:t,value:h}))}function ca({children:e,location:t}){return Ri(la(e),t)}F.Component;function la(e,t=[]){let n=[];return F.Children.forEach(e,(e,r)=>{if(!F.isValidElement(e))return;let i=[...t,r];if(e.type===F.Fragment){n.push.apply(n,la(e.props.children,i));return}I(e.type===oa,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),I(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=la(e.props.children,i)),n.push(a)}),n}var ua=`get`,da=`application/x-www-form-urlencoded`;function fa(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function pa(e){return fa(e)&&e.tagName.toLowerCase()===`button`}function ma(e){return fa(e)&&e.tagName.toLowerCase()===`form`}function ha(e){return fa(e)&&e.tagName.toLowerCase()===`input`}function ga(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function _a(e,t){return e.button===0&&(!t||t===`_self`)&&!ga(e)}var va=null;function ya(){if(va===null)try{new FormData(document.createElement(`form`),0),va=!1}catch{va=!0}return va}var ba=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function xa(e){return e!=null&&!ba.has(e)?(br(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${da}"`),null):e}function Sa(e,t){let n,r,i,a,o;if(ma(e)){let o=e.getAttribute(`action`);r=o?Yr(o,t):null,n=e.getAttribute(`method`)||ua,i=xa(e.getAttribute(`enctype`))||da,a=new FormData(e)}else if(pa(e)||ha(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Yr(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||ua,i=xa(e.getAttribute(`formenctype`))||xa(o.getAttribute(`enctype`))||da,a=new FormData(o,e),!ya()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(fa(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=ua,r=null,i=da,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Ca={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},wa=/[&><\u2028\u2029]/g;function Ta(e){return e.replace(wa,e=>Ca[e])}function Ea(e,t){if(e===!1||e==null)throw Error(t)}function Da(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&Yr(i.pathname,t)===`/`?i.pathname=`${ii(t)}/_root.${r}`:i.pathname=`${ii(i.pathname)}.${r}`,i}async function Oa(e,t){if(e.id in t)return t[e.id];try{let n=await pr(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function ka(e){return e!=null&&typeof e.page==`string`}function Aa(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function ja(e,t,n){return Ia((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await Oa(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(Aa).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function Ma(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function Na(e,t,{includeHydrateFallback:n}={}){return Pa(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function Pa(e){return[...new Set(e)]}function Fa(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Ia(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!ka(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Fa(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function La(){let e=F.useContext(_i);return Ea(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Ra(){let e=F.useContext(vi);return Ea(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var za=F.createContext(void 0);za.displayName=`FrameworkContext`;function Ba(){let e=F.useContext(za);return Ea(e,`You must render this element inside a <HydratedRouter> element`),e}function Va(e,t){let n=F.useContext(za),[r,i]=F.useState(!1),[a,o]=F.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=F.useRef(null);F.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),F.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Ha(s,p),onBlur:Ha(c,m),onMouseEnter:Ha(l,p),onMouseLeave:Ha(u,m),onTouchStart:Ha(d,p)}]:[a,f,{}]:[!1,f,{}]}function Ha(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Ua({page:e,...t}){let n=bi(),{nonce:r}=Ba(),{router:i}=La(),a=F.useMemo(()=>Or(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?F.createElement(Ga,{page:e,matches:a,...t}):F.createElement(Ka,{page:e,matches:a,...t})):null}function Wa(e){let{manifest:t,routeModules:n}=Ba(),[r,i]=F.useState([]);return F.useEffect(()=>{let r=!1;return ja(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Ga({page:e,matches:t,...n}){let r=L(),{future:i}=Ba(),{basename:a}=La(),o=F.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=Da(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return F.createElement(F.Fragment,null,o.map(e=>F.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Ka({page:e,matches:t,...n}){let r=L(),{future:i,manifest:a,routeModules:o}=Ba(),{basename:s}=La(),{loaderData:c,matches:l}=Ra(),u=F.useMemo(()=>Ma(e,t,l,a,r,`data`),[e,t,l,a,r]),d=F.useMemo(()=>Ma(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=F.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=Da(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=F.useMemo(()=>Na(d,a),[d,a]),m=Wa(d);return F.createElement(F.Fragment,null,f.map(e=>F.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>F.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>F.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function qa(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}F.Component;var Ja=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Ja&&(window.__reactRouterVersion=`7.18.1`)}catch{}function Ya({basename:e,children:t,useTransitions:n,window:r}){let i=F.useRef();i.current??=yr({window:r,v5Compat:!0});let a=i.current,[o,s]=F.useState({action:a.action,location:a.location}),c=F.useCallback(e=>{n===!1?s(e):F.startTransition(()=>s(e))},[n]);return F.useLayoutEffect(()=>a.listen(c),[a,c]),F.createElement(sa,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}function Xa({basename:e,children:t,history:n,useTransitions:r}){let[i,a]=F.useState({action:n.action,location:n.location}),o=F.useCallback(e=>{r===!1?a(e):F.startTransition(()=>a(e))},[r]);return F.useLayoutEffect(()=>n.listen(o),[n,o]),F.createElement(sa,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,useTransitions:r})}Xa.displayName=`unstable_HistoryRouter`;var B=F.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=F.useContext(wi),v=typeof l==`string`&&mr.test(l),y=fi(l,h);l=y.to;let b=Ni(l,{relative:r}),x=L(),S=null;if(o){let e=ti(o,[],x.mask?x.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:ri([h,e.pathname])),S=g.createHref(e)}let[C,w,ee]=Va(n,p),te=ro(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function T(t){e&&e(t),t.defaultPrevented||te(t)}let E=!(y.isExternal||i),ne=F.createElement(`a`,{...p,...ee,href:(E?S:void 0)||y.absoluteURL||b,onClick:E?T:e,ref:qa(m,w),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return C&&!v?F.createElement(F.Fragment,null,ne,F.createElement(Ua,{page:b})):ne});B.displayName=`Link`;var Za=F.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Li(a,{relative:c.relative}),d=L(),f=F.useContext(vi),{navigator:p,basename:m}=F.useContext(wi),h=f!=null&&U(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=Yr(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,x=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),S={isActive:b,isPending:x,isTransitioning:h},C=b?e:void 0,w;w=typeof n==`function`?n(S):[n,b?`active`:null,x?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let ee=typeof i==`function`?i(S):i;return F.createElement(B,{...c,"aria-current":C,className:w,ref:l,style:ee,to:a,viewTransition:o},typeof s==`function`?s(S):s)});Za.displayName=`NavLink`;var Qa=F.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=ua,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=F.useContext(wi),g=oo(),_=so(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&mr.test(s);return F.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?F.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Qa.displayName=`Form`;function $a({getKey:e,storageKey:t,...n}){let r=F.useContext(za),{basename:i}=F.useContext(wi),a=L(),o=ea();uo({getKey:e,storageKey:t});let s=F.useMemo(()=>{if(!r||!e)return null;let t=lo(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return n.nonce==null&&r?.nonce&&(n.nonce=r.nonce),F.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${Ta(JSON.stringify(t||co))}, ${Ta(JSON.stringify(s))})`}})}$a.displayName=`ScrollRestoration`;function eo(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function to(e){let t=F.useContext(_i);return I(t,eo(e)),t}function no(e){let t=F.useContext(vi);return I(t,eo(e)),t}function ro(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Fi(),d=L(),f=Li(e,{relative:o});return F.useCallback(p=>{if(_a(p,t)){p.preventDefault();let t=n===void 0?wr(d)===wr(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?F.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var io=0,ao=()=>`__${String(++io)}__`;function oo(){let{router:e}=to(`useSubmit`),{basename:t}=F.useContext(wi),n=Qi(),r=e.fetch,i=e.navigate;return F.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Sa(e,t);if(a.navigate===!1){let e=a.fetcherKey||ao();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function so(e,{relative:t}={}){let{basename:n}=F.useContext(wi),r=F.useContext(Ei);I(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Li(e||`.`,{relative:t})},o=L();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:ri([n,a.pathname])),wr(a)}var co=`react-router-scroll-positions`,V={};function lo(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:Yr(e.pathname,n)||e.pathname},t)),i??=e.key,i}function uo({getKey:e,storageKey:t}={}){let{router:n}=to(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=no(`useScrollRestoration`),{basename:a}=F.useContext(wi),o=L(),s=ea(),c=$i();F.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),H(F.useCallback(()=>{if(c.state===`idle`){let t=lo(o,s,a,e);V[t]=window.scrollY}try{sessionStorage.setItem(t||co,JSON.stringify(V))}catch(e){br(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(F.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||co);e&&(V=JSON.parse(e))}catch{}},[t]),F.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(V,()=>window.scrollY,e?(t,n)=>lo(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),F.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{br(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function H(e,t){let{capture:n}=t||{};F.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function U(e,{relative:t}={}){let n=F.useContext(xi);I(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=to(`useViewTransitionState`),i=Li(e,{relative:t});if(!n.isTransitioning)return!1;let a=Yr(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Yr(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Gr(i.pathname,o)!=null||Gr(i.pathname,a)!=null}var fo=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),W=o(((e,t)=>{t.exports=fo()}))(),po=(0,F.createContext)(),mo=({children:e})=>{let[t,n]=(0,F.useState)(null),[r,i]=(0,F.useState)(!0),[a,o]=(0,F.useState)(null),[s,c]=(0,F.useState)(!1),[l,u]=(0,F.useState)(()=>{let e=document.cookie.split(`;`).find(e=>e.trim().startsWith(`theme=`));return e?e.split(`=`)[1].trim():window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}),d=async()=>{try{i(!0);let e=await P.get(`/api/settings`);e.data.success&&(n(e.data.data),e.data.data.themePrimaryColor&&(document.documentElement.style.setProperty(`--primary`,e.data.data.themePrimaryColor),document.documentElement.style.setProperty(`--primary-hover`,e.data.data.themePrimaryColor+`cc`),document.documentElement.style.setProperty(`--primary-glow`,e.data.data.themePrimaryColor+`26`)))}catch(e){console.error(`Failed to fetch school settings from server:`,e),o(`Could not connect to CMS settings database.`)}finally{i(!1)}};return(0,F.useEffect)(()=>{d()},[]),(0,F.useEffect)(()=>{l===`dark`?document.documentElement.classList.add(`dark`):document.documentElement.classList.remove(`dark`),document.cookie=`theme=${l}; path=/; max-age=31536000; SameSite=Lax`},[l]),(0,W.jsx)(po.Provider,{value:{settings:t,loading:r,error:a,theme:l,toggleTheme:()=>{u(e=>e===`light`?`dark`:`light`)},refreshSettings:d,isAdmissionModalOpen:s,openAdmissionModal:()=>c(!0),closeAdmissionModal:()=>c(!1)},children:e})},ho=()=>(0,F.useContext)(po),go=(0,F.createContext)(),_o=({children:e})=>{let[t,n]=(0,F.useState)(null),[r,i]=(0,F.useState)(!0),a=async()=>{try{i(!0);let e=await P.get(`/api/auth/verify`,{withCredentials:!0});e.data.success?n(e.data.admin):n(null)}catch{n(null)}finally{i(!1)}};return(0,F.useEffect)(()=>{a()},[]),(0,W.jsx)(go.Provider,{value:{admin:t,loading:r,login:async(e,t,r)=>{try{let i=await P.post(`/api/auth/login`,{username:e,password:t,rememberMe:r},{withCredentials:!0});return i.data.success?(n(i.data.admin),{success:!0}):{success:!1,message:i.data.message||`Login failed`}}catch(e){return{success:!1,message:e.response?.data?.message||`Server connection error. Please verify backend status.`}}},logout:async()=>{try{return(await P.post(`/api/auth/logout`,{},{withCredentials:!0})).data.success?(n(null),{success:!0}):{success:!1,message:`Logout rejected`}}catch{return{success:!1,message:`Connection error during logout`}}},updateCredentials:async(e,t)=>{try{let r={username:e};t&&(r.password=t);let i=await P.put(`/api/auth/settings`,r,{withCredentials:!0});return i.data.success?(n(i.data.admin),{success:!0}):{success:!1,message:i.data.message||`Operation failed`}}catch(e){return{success:!1,message:e.response?.data?.message||`Connection error updating credentials`}}},checkAuth:a},children:e})},vo=()=>(0,F.useContext)(go);function yo(){let{settings:e,theme:t,toggleTheme:n,openAdmissionModal:r}=ho(),{admin:i}=vo(),[a,o]=(0,F.useState)(!1),[s,c]=(0,F.useState)(!1),l=L();(0,F.useEffect)(()=>{let e=()=>{o(window.scrollY>40)};return window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),(0,F.useEffect)(()=>{c(!1)},[l]);let u=e?.schoolName||`School CMS`,d=e?.logoUrl||``,f=e=>l.pathname===e?`nav-link active-link`:`nav-link`;return(0,W.jsxs)(W.Fragment,{children:[e?.admissionsOpen&&(0,W.jsx)(`div`,{className:`top-banner`,children:(0,W.jsxs)(`div`,{className:`container banner-content`,children:[(0,W.jsx)(`span`,{className:`banner-badge`,children:`Admissions Open 2026-27`}),(0,W.jsx)(`span`,{className:`banner-text`,children:`Enroll your child today in our premium co-ed boarding and day school.`}),(0,W.jsx)(`button`,{onClick:r,className:`banner-link-btn`,children:`Apply Now →`})]})}),(0,W.jsxs)(`header`,{className:`glass-nav ${a?`scrolled`:``}`,children:[(0,W.jsxs)(`div`,{className:`container nav-container`,children:[(0,W.jsxs)(B,{to:`/`,className:`nav-brand`,children:[d?(0,W.jsx)(`img`,{src:d,alt:u,className:`nav-logo`}):(0,W.jsx)(`div`,{className:`nav-logo-fallback`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`school`})}),(0,W.jsxs)(`div`,{className:`brand-texts`,children:[(0,W.jsx)(`span`,{className:`brand-name`,children:u}),(0,W.jsx)(`span`,{className:`brand-tagline`,children:`Excellence in Education`})]})]}),(0,W.jsxs)(`nav`,{className:`desktop-links`,children:[(0,W.jsx)(B,{to:`/`,className:f(`/`),children:`Home`}),(0,W.jsx)(B,{to:`/about`,className:f(`/about`),children:`About`}),(0,W.jsx)(B,{to:`/gallery`,className:f(`/gallery`),children:`Gallery`}),(0,W.jsx)(B,{to:`/contact`,className:f(`/contact`),children:`Contact`}),(0,W.jsx)(`button`,{onClick:r,className:`nav-apply-btn`,children:`Apply Online`}),i?(0,W.jsxs)(B,{to:`/admin`,className:`nav-admin-btn`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm`,children:`dashboard`}),` Dashboard`]}):(0,W.jsxs)(B,{to:`/admin`,className:`nav-admin-btn`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm`,children:`admin_panel_settings`}),` Admin`]}),(0,W.jsx)(`button`,{onClick:n,className:`theme-switch`,"aria-label":`Toggle Theme`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:t===`dark`?`light_mode`:`dark_mode`})}),(0,W.jsx)(`div`,{id:`google_translate_element_desktop`,className:`translate-widget`})]}),(0,W.jsxs)(`div`,{className:`mobile-actions`,children:[(0,W.jsx)(`button`,{onClick:n,className:`theme-switch mobile-theme-btn`,"aria-label":`Toggle Theme`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:t===`dark`?`light_mode`:`dark_mode`})}),(0,W.jsxs)(`button`,{className:`hamburger ${s?`open`:``}`,onClick:()=>c(e=>!e),"aria-label":`Open menu`,children:[(0,W.jsx)(`span`,{}),(0,W.jsx)(`span`,{}),(0,W.jsx)(`span`,{})]})]})]}),(0,W.jsx)(`nav`,{className:`mobile-nav-drawer ${s?`open`:``}`,children:(0,W.jsxs)(`div`,{className:`mobile-drawer-content`,children:[(0,W.jsx)(B,{to:`/`,className:f(`/`),children:`Home`}),(0,W.jsx)(B,{to:`/about`,className:f(`/about`),children:`About`}),(0,W.jsx)(B,{to:`/gallery`,className:f(`/gallery`),children:`Gallery`}),(0,W.jsx)(B,{to:`/contact`,className:f(`/contact`),children:`Contact`}),(0,W.jsx)(`button`,{onClick:()=>{c(!1),r()},className:`mobile-apply-btn`,children:`Apply Online`}),(0,W.jsxs)(B,{to:`/admin`,className:`mobile-admin-link`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`admin_panel_settings`}),` Admin Panel`]}),(0,W.jsxs)(`div`,{className:`mobile-translate-container`,children:[(0,W.jsx)(`span`,{className:`text-xs font-bold uppercase tracking-wider text-muted`,children:`Translate Page`}),(0,W.jsx)(`div`,{id:`google_translate_element_mobile`,className:`translate-widget`})]})]})})]}),(0,W.jsx)(`style`,{children:`
        .top-banner {
          background: linear-gradient(90deg, var(--primary) 0%, var(--primary-hover) 100%);
          color: var(--text-white);
          padding: 8px 0;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
          position: relative;
          z-index: 1001;
        }
        .banner-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .banner-badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 2px 10px;
          border-radius: var(--radius-full);
          font-size: 11px;
          text-transform: uppercase;
          font-weight: 700;
          animation: pulse 2.5s infinite;
        }
        .banner-link-btn {
          background: transparent;
          color: white;
          text-decoration: underline;
          font-weight: 800;
          cursor: pointer;
        }
        .nav-apply-btn {
          background: var(--primary);
          color: white;
          border-radius: var(--radius-full);
          padding: 8px 20px;
          font-size: 13.5px;
          font-weight: 750;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: 0 4px 12px var(--primary-glow);
        }
        .nav-apply-btn:hover {
          background: var(--primary-hover);
          transform: translateY(-1.5px);
          box-shadow: 0 6px 16px var(--primary-glow);
        }
        .mobile-apply-btn {
          background: var(--primary);
          color: white;
          border-radius: var(--radius-md);
          padding: 12px 24px;
          font-size: 15px;
          font-weight: 750;
          cursor: pointer;
          width: 100%;
          text-align: center;
          margin-bottom: 8px;
        }
        .glass-nav {
          padding: 16px 0;
          background: transparent;
          border-bottom: 1px solid transparent;
        }
        .glass-nav.scrolled {
          padding: 12px 0;
        }
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nav-logo {
          height: 48px;
          width: auto;
          object-fit: contain;
        }
        .nav-logo-fallback {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-name {
          font-family: var(--font-display);
          font-weight: 900;
          font-size: 20px;
          color: var(--text-main);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }
        .brand-tagline {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          font-weight: 700;
          margin-top: 2px;
        }
        .desktop-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .nav-link {
          font-weight: 600;
          font-size: 14px;
          color: var(--text-secondary);
          position: relative;
          padding: 8px 0;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--primary);
          border-radius: 99px;
          transition: width var(--transition-fast);
        }
        .nav-link:hover::after,
        .active-link::after {
          width: 100%;
        }
        .nav-link:hover,
        .active-link {
          color: var(--primary);
        }
        .nav-admin-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          border: 1.5px solid rgba(239, 68, 68, 0.4);
          background: rgba(239, 68, 68, 0.05);
          color: #ef4444;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .nav-admin-btn:hover {
          background: rgba(239, 68, 68, 0.15);
          border-color: #ef4444;
          transform: translateY(-2px);
        }
        .mobile-actions {
          display: none;
          align-items: center;
          gap: 16px;
        }
        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 32px;
          background: transparent;
          cursor: pointer;
        }
        .hamburger span {
          display: block;
          width: 100%;
          height: 2.5px;
          background: var(--text-secondary);
          border-radius: 2px;
          transition: all var(--transition-fast);
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); background: var(--primary); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); background: var(--primary); }
        
        .mobile-nav-drawer {
          position: fixed;
          top: 110px; /* Offset to cover space below nav bar */
          right: -100%;
          width: 300px;
          bottom: 0;
          background: var(--bg-surface);
          border-left: 1px solid var(--border-light);
          box-shadow: var(--shadow-medium);
          z-index: 999;
          transition: right var(--transition-normal);
          padding: 32px;
        }
        .mobile-nav-drawer.open {
          right: 0;
        }
        .mobile-drawer-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .mobile-drawer-content .nav-link {
          font-size: 18px;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 10px;
        }
        .mobile-admin-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 700;
          color: #ef4444;
          margin-top: 10px;
        }
        .mobile-translate-container {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .translate-widget {
          min-width: 100px;
          height: 30px;
        }
        @media (max-width: 820px) {
          .desktop-links { display: none; }
          .mobile-actions { display: flex; }
        }
      `})]})}function bo(){let{settings:e}=ho(),t=e?.schoolName||`School CMS Template`,n=e?.address||`128 Scholars Way, Academic Hills`,r=e?.phone||`+91 98765 43210`,i=e?.email||`info@schoolcms.demo`,a=e?.emergencyNumber||``,o=e?.workingHours||`Mon - Fri: 8:00 AM - 2:00 PM`,s=e?.mapsUrl||``;return(0,W.jsxs)(`footer`,{className:`main-footer`,children:[(0,W.jsxs)(`div`,{className:`container footer-grid`,children:[(0,W.jsxs)(`div`,{className:`footer-brand-col`,children:[(0,W.jsx)(`h3`,{className:`footer-title`,children:t}),(0,W.jsx)(`p`,{className:`footer-desc`,children:`Empowering students with knowledge, character, and skills. Dedicated to quality co-educational training and academic leadership.`}),(0,W.jsxs)(`div`,{className:`footer-social-links`,children:[e?.facebookUrl&&(0,W.jsx)(`a`,{href:e.facebookUrl,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Facebook`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`facebook`})}),e?.instagramUrl&&(0,W.jsx)(`a`,{href:e.instagramUrl,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Instagram`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`camera_alt`})}),e?.twitterUrl&&(0,W.jsx)(`a`,{href:e.twitterUrl,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Twitter`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`alternative_email`})}),e?.youtubeUrl&&(0,W.jsx)(`a`,{href:e.youtubeUrl,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`YouTube`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`play_circle_filled`})})]})]}),(0,W.jsxs)(`div`,{className:`footer-links-col`,children:[(0,W.jsx)(`h4`,{className:`footer-heading`,children:`Quick Links`}),(0,W.jsxs)(`ul`,{className:`footer-links-list`,children:[(0,W.jsx)(`li`,{children:(0,W.jsx)(B,{to:`/`,children:`Home`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(B,{to:`/about`,children:`About Us`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(B,{to:`/gallery`,children:`Photo Gallery`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(B,{to:`/contact`,children:`Admission Inquiry`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(B,{to:`/admin`,children:`Administration`})})]})]}),(0,W.jsxs)(`div`,{className:`footer-links-col`,children:[(0,W.jsx)(`h4`,{className:`footer-heading`,children:`Academic Streams`}),(0,W.jsxs)(`ul`,{className:`footer-links-list`,children:[(0,W.jsx)(`li`,{children:(0,W.jsx)(`span`,{className:`text-muted`,children:`Science (PCM / PCB)`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(`span`,{className:`text-muted`,children:`Commerce & Computer Science`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(`span`,{className:`text-muted`,children:`Arts & Humanities`})}),(0,W.jsx)(`li`,{children:(0,W.jsx)(`span`,{className:`text-muted`,children:`Primary Education (K-10)`})})]})]}),(0,W.jsxs)(`div`,{className:`footer-contact-col`,children:[(0,W.jsx)(`h4`,{className:`footer-heading`,children:`Contact Details`}),(0,W.jsxs)(`ul`,{className:`footer-contact-list`,children:[(0,W.jsxs)(`li`,{children:[(0,W.jsx)(`span`,{className:`material-icons footer-icon text-primary`,children:`location_on`}),(0,W.jsx)(`span`,{className:`text-sm`,children:n})]}),(0,W.jsxs)(`li`,{children:[(0,W.jsx)(`span`,{className:`material-icons footer-icon text-primary`,children:`phone`}),(0,W.jsx)(`span`,{className:`text-sm`,children:r})]}),a&&(0,W.jsxs)(`li`,{children:[(0,W.jsx)(`span`,{className:`material-icons footer-icon text-red`,children:`emergency`}),(0,W.jsxs)(`span`,{className:`text-sm`,children:[`Emergency: `,a]})]}),(0,W.jsxs)(`li`,{children:[(0,W.jsx)(`span`,{className:`material-icons footer-icon text-primary`,children:`email`}),(0,W.jsx)(`span`,{className:`text-sm`,children:i})]}),(0,W.jsxs)(`li`,{children:[(0,W.jsx)(`span`,{className:`material-icons footer-icon text-primary`,children:`schedule`}),(0,W.jsx)(`span`,{className:`text-sm`,children:o})]})]}),s&&(0,W.jsx)(`div`,{className:`footer-map-container`,children:(0,W.jsx)(`iframe`,{title:`School Location Map`,src:s,className:`footer-map-frame`,allowFullScreen:``,loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`})})]})]}),(0,W.jsx)(`div`,{className:`footer-bottom`,children:(0,W.jsxs)(`div`,{className:`container footer-bottom-content`,children:[(0,W.jsxs)(`p`,{className:`text-xs text-muted`,children:[`© `,new Date().getFullYear(),` `,t,`. All rights reserved.`]}),(0,W.jsxs)(`div`,{className:`footer-bottom-links`,children:[(0,W.jsx)(B,{to:`/admin`,className:`text-xs hover-primary`,children:`Admin Console`}),(0,W.jsx)(`span`,{className:`bullet-dot`,children:`•`}),(0,W.jsx)(`span`,{className:`text-xs text-muted`,children:`SaaS School CMS Template`})]})]})}),(0,W.jsx)(`style`,{children:`
        .main-footer {
          background: #090d16;
          color: #94a3b8;
          padding-top: 80px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 2fr;
          gap: 40px;
          padding-bottom: 60px;
        }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .footer-title {
          font-size: 22px;
          color: #ffffff;
          font-weight: 800;
        }
        .footer-desc {
          font-size: 14px;
          line-height: 1.6;
          color: #64748b;
        }
        .footer-social-links {
          display: flex;
          gap: 12px;
          margin-top: 12px;
        }
        .footer-social-links a {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          transition: all var(--transition-fast);
        }
        .footer-social-links a:hover {
          background: var(--primary);
          color: #ffffff;
          border-color: var(--primary);
          transform: translateY(-4px);
        }
        .footer-heading {
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #ffffff;
          margin-bottom: 24px;
          font-weight: 700;
        }
        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-links-list a {
          font-size: 14px;
          color: #64748b;
        }
        .footer-links-list a:hover {
          color: var(--primary);
          padding-left: 4px;
        }
        .footer-contact-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        .footer-icon {
          font-size: 18px;
          margin-top: 2px;
          flex-shrink: 0;
        }
        .text-red {
          color: #ef4444;
        }
        .footer-map-container {
          margin-top: 20px;
          height: 150px;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }
        .footer-map-frame {
          width: 100%;
          height: 100%;
          border: 0;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 30px 0;
          background: #06090f;
        }
        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .bullet-dot {
          color: #334155;
        }
        .hover-primary:hover {
          color: var(--primary);
        }
      `})]})}var xo={};(function e(t,n,r,i){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),o=typeof Path2D==`function`&&typeof DOMMatrix==`function`,s=(function(){if(!t.OffscreenCanvas)return!1;try{var e=new OffscreenCanvas(1,1),n=e.getContext(`2d`);n.fillRect(0,0,1,1);var r=e.transferToImageBitmap();n.createPattern(r,`no-repeat`)}catch{return!1}return!0})();function c(){}function l(e){var r=n.exports.Promise,i=r===void 0?t.Promise:r;return typeof i==`function`?new i(e):(e(c,c),null)}var u=(function(e,t){return{transform:function(n){if(e)return n;if(t.has(n))return t.get(n);var r=new OffscreenCanvas(n.width,n.height);return r.getContext(`2d`).drawImage(n,0,0),t.set(n,r),r},clear:function(){t.clear()}}})(s,new Map),d=function(){var e,t,n={},r=0;return typeof requestAnimationFrame==`function`&&typeof cancelAnimationFrame==`function`?(e=function(e){var t=Math.random();return n[t]=requestAnimationFrame(function i(a){r===a||r+16-1<a?(r=a,delete n[t],e()):n[t]=requestAnimationFrame(i)}),t},t=function(e){n[e]&&cancelAnimationFrame(n[e])}):(e=function(e){return setTimeout(e,16)},t=function(e){return clearTimeout(e)}),{frame:e,cancel:t}}(),f=(function(){var t,n,i={};function o(e){function t(t,n){e.postMessage({options:t||{},callback:n})}e.init=function(t){var n=t.transferControlToOffscreen();e.postMessage({canvas:n},[n])},e.fire=function(r,a,o){if(n)return t(r,null),n;var s=Math.random().toString(36).slice(2);return n=l(function(a){function c(t){t.data.callback===s&&(delete i[s],e.removeEventListener(`message`,c),n=null,u.clear(),o(),a())}e.addEventListener(`message`,c),t(r,s),i[s]=c.bind(null,{data:{callback:s}})}),n},e.reset=function(){for(var t in e.postMessage({reset:!0}),i)i[t](),delete i[t]}}return function(){if(t)return t;if(!r&&a){var n=[`var CONFETTI, SIZE = {}, module = {};`,`(`+e.toString()+`)(this, module, true, SIZE);`,`onmessage = function(msg) {`,`  if (msg.data.options) {`,`    CONFETTI(msg.data.options).then(function () {`,`      if (msg.data.callback) {`,`        postMessage({ callback: msg.data.callback });`,`      }`,`    });`,`  } else if (msg.data.reset) {`,`    CONFETTI && CONFETTI.reset();`,`  } else if (msg.data.resize) {`,`    SIZE.width = msg.data.resize.width;`,`    SIZE.height = msg.data.resize.height;`,`  } else if (msg.data.canvas) {`,`    SIZE.width = msg.data.canvas.width;`,`    SIZE.height = msg.data.canvas.height;`,`    CONFETTI = module.exports.create(msg.data.canvas);`,`  }`,`}`].join(`
`);try{t=new Worker(URL.createObjectURL(new Blob([n])))}catch(e){return typeof console<`u`&&typeof console.warn==`function`&&console.warn(`🎊 Could not load worker`,e),null}o(t)}return t}})(),p={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:[`square`,`circle`],zIndex:100,colors:[`#26ccff`,`#a25afd`,`#ff5e7e`,`#88ff5a`,`#fcff42`,`#ffa62d`,`#ff36ff`],disableForReducedMotion:!1,scalar:1};function m(e,t){return t?t(e):e}function h(e){return e!=null}function g(e,t,n){return m(e&&h(e[t])?e[t]:p[t],n)}function _(e){return e<0?0:Math.floor(e)}function v(e,t){return Math.floor(Math.random()*(t-e))+e}function y(e){return parseInt(e,16)}function b(e){return e.map(x)}function x(e){var t=String(e).replace(/[^0-9a-f]/gi,``);return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:y(t.substring(0,2)),g:y(t.substring(2,4)),b:y(t.substring(4,6))}}function S(e){var t=g(e,`origin`,Object);return t.x=g(t,`x`,Number),t.y=g(t,`y`,Number),t}function C(e){e.width=document.documentElement.clientWidth,e.height=document.documentElement.clientHeight}function w(e){var t=e.getBoundingClientRect();e.width=t.width,e.height=t.height}function ee(e){var t=document.createElement(`canvas`);return t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`,t.style.pointerEvents=`none`,t.style.zIndex=e,t}function te(e,t,n,r,i,a,o,s,c){e.save(),e.translate(t,n),e.rotate(a),e.scale(r,i),e.arc(0,0,1,o,s,c),e.restore()}function T(e){var t=e.angle*(Math.PI/180),n=e.spread*(Math.PI/180);return{x:e.x,y:e.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:e.startVelocity*.5+Math.random()*e.startVelocity,angle2D:-t+(.5*n-Math.random()*n),tiltAngle:(Math.random()*.5+.25)*Math.PI,color:e.color,shape:e.shape,tick:0,totalTicks:e.ticks,decay:e.decay,drift:e.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:e.gravity*3,ovalScalar:.6,scalar:e.scalar,flat:e.flat}}function E(e,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var n=t.tick++/t.totalTicks,r=t.x+t.random*t.tiltCos,i=t.y+t.random*t.tiltSin,a=t.wobbleX+t.random*t.tiltCos,s=t.wobbleY+t.random*t.tiltSin;if(e.fillStyle=`rgba(`+t.color.r+`, `+t.color.g+`, `+t.color.b+`, `+(1-n)+`)`,e.beginPath(),o&&t.shape.type===`path`&&typeof t.shape.path==`string`&&Array.isArray(t.shape.matrix))e.fill(ae(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(a-r)*.1,Math.abs(s-i)*.1,Math.PI/10*t.wobble));else if(t.shape.type===`bitmap`){var c=Math.PI/10*t.wobble,l=Math.abs(a-r)*.1,d=Math.abs(s-i)*.1,f=t.shape.bitmap.width*t.scalar,p=t.shape.bitmap.height*t.scalar,m=new DOMMatrix([Math.cos(c)*l,Math.sin(c)*l,-Math.sin(c)*d,Math.cos(c)*d,t.x,t.y]);m.multiplySelf(new DOMMatrix(t.shape.matrix));var h=e.createPattern(u.transform(t.shape.bitmap),`no-repeat`);h.setTransform(m),e.globalAlpha=1-n,e.fillStyle=h,e.fillRect(t.x-f/2,t.y-p/2,f,p),e.globalAlpha=1}else if(t.shape===`circle`)e.ellipse?e.ellipse(t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):te(e,t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape===`star`)for(var g=Math.PI/2*3,_=4*t.scalar,v=8*t.scalar,y=t.x,b=t.y,x=5,S=Math.PI/x;x--;)y=t.x+Math.cos(g)*v,b=t.y+Math.sin(g)*v,e.lineTo(y,b),g+=S,y=t.x+Math.cos(g)*_,b=t.y+Math.sin(g)*_,e.lineTo(y,b),g+=S;else e.moveTo(Math.floor(t.x),Math.floor(t.y)),e.lineTo(Math.floor(t.wobbleX),Math.floor(i)),e.lineTo(Math.floor(a),Math.floor(s)),e.lineTo(Math.floor(r),Math.floor(t.wobbleY));return e.closePath(),e.fill(),t.tick<t.totalTicks}function ne(e,t,n,a,o){var s=t.slice(),c=e.getContext(`2d`),f,p,m=l(function(t){function l(){f=p=null,c.clearRect(0,0,a.width,a.height),u.clear(),o(),t()}function m(){r&&!(a.width===i.width&&a.height===i.height)&&(a.width=e.width=i.width,a.height=e.height=i.height),!a.width&&!a.height&&(n(e),a.width=e.width,a.height=e.height),c.clearRect(0,0,a.width,a.height),s=s.filter(function(e){return E(c,e)}),s.length?f=d.frame(m):l()}f=d.frame(m),p=l});return{addFettis:function(e){return s=s.concat(e),m},canvas:e,promise:m,reset:function(){f&&d.cancel(f),p&&p()}}}function re(e,n){var r=!e,i=!!g(n||{},`resize`),o=!1,s=g(n,`disableForReducedMotion`,Boolean),c=a&&g(n||{},`useWorker`)?f():null,u=r?C:w,d=e&&c?!!e.__confetti_initialized:!1,p=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion)`).matches,m;function h(t,n,r){for(var i=g(t,`particleCount`,_),a=g(t,`angle`,Number),o=g(t,`spread`,Number),s=g(t,`startVelocity`,Number),c=g(t,`decay`,Number),l=g(t,`gravity`,Number),d=g(t,`drift`,Number),f=g(t,`colors`,b),p=g(t,`ticks`,Number),h=g(t,`shapes`),y=g(t,`scalar`),x=!!g(t,`flat`),C=S(t),w=i,ee=[],te=e.width*C.x,E=e.height*C.y;w--;)ee.push(T({x:te,y:E,angle:a,spread:o,startVelocity:s,color:f[w%f.length],shape:h[v(0,h.length)],ticks:p,decay:c,gravity:l,drift:d,scalar:y,flat:x}));return m?m.addFettis(ee):(m=ne(e,ee,u,n,r),m.promise)}function y(n){var a=s||g(n,`disableForReducedMotion`,Boolean),f=g(n,`zIndex`,Number);if(a&&p)return l(function(e){e()});r&&m?e=m.canvas:r&&!e&&(e=ee(f),document.body.appendChild(e)),i&&!d&&u(e);var _={width:e.width,height:e.height};c&&!d&&c.init(e),d=!0,c&&(e.__confetti_initialized=!0);function v(){if(c){var t={getBoundingClientRect:function(){if(!r)return e.getBoundingClientRect()}};u(t),c.postMessage({resize:{width:t.width,height:t.height}});return}_.width=_.height=null}function y(){m=null,i&&(o=!1,t.removeEventListener(`resize`,v)),r&&e&&(document.body.contains(e)&&document.body.removeChild(e),e=null,d=!1)}return i&&!o&&(o=!0,t.addEventListener(`resize`,v,!1)),c?c.fire(n,_,y):h(n,_,y)}return y.reset=function(){c&&c.reset(),m&&m.reset()},y}var D;function ie(){return D||=re(null,{useWorker:!0,resize:!0}),D}function ae(e,t,n,r,i,a,o){var s=new Path2D(e),c=new Path2D;c.addPath(s,new DOMMatrix(t));var l=new Path2D;return l.addPath(c,new DOMMatrix([Math.cos(o)*i,Math.sin(o)*i,-Math.sin(o)*a,Math.cos(o)*a,n,r])),l}function oe(e){if(!o)throw Error(`path confetti are not supported in this browser`);var t,n;typeof e==`string`?t=e:(t=e.path,n=e.matrix);var r=new Path2D(t),i=document.createElement(`canvas`).getContext(`2d`);if(!n){for(var a=1e3,s=a,c=a,l=0,u=0,d,f,p=0;p<a;p+=2)for(var m=0;m<a;m+=2)i.isPointInPath(r,p,m,`nonzero`)&&(s=Math.min(s,p),c=Math.min(c,m),l=Math.max(l,p),u=Math.max(u,m));d=l-s,f=u-c;var h=10,g=Math.min(h/d,h/f);n=[g,0,0,g,-Math.round(d/2+s)*g,-Math.round(f/2+c)*g]}return{type:`path`,path:t,matrix:n}}function se(e){var t,n=1,r=`#000000`,i=`"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif`;typeof e==`string`?t=e:(t=e.text,n=`scalar`in e?e.scalar:n,i=`fontFamily`in e?e.fontFamily:i,r=`color`in e?e.color:r);var a=10*n,o=``+a+`px `+i,s=new OffscreenCanvas(a,a),c=s.getContext(`2d`);c.font=o;var l=c.measureText(t),u=Math.ceil(l.actualBoundingBoxRight+l.actualBoundingBoxLeft),d=Math.ceil(l.actualBoundingBoxAscent+l.actualBoundingBoxDescent),f=2,p=l.actualBoundingBoxLeft+f,m=l.actualBoundingBoxAscent+f;u+=f+f,d+=f+f,s=new OffscreenCanvas(u,d),c=s.getContext(`2d`),c.font=o,c.fillStyle=r,c.fillText(t,p,m);var h=1/n;return{type:`bitmap`,bitmap:s.transferToImageBitmap(),matrix:[h,0,0,h,-u*h/2,-d*h/2]}}n.exports=function(){return ie().apply(this,arguments)},n.exports.reset=function(){ie().reset()},n.exports.create=re,n.exports.shapeFromPath=oe,n.exports.shapeFromText=se})((function(){return typeof window<`u`?window:typeof self<`u`?self:this||{}})(),xo,!1);var So=xo.exports;xo.exports.create;function Co(){let{isAdmissionModalOpen:e,closeAdmissionModal:t,settings:n}=ho(),[r,i]=(0,F.useState)({studentName:``,parentName:``,fatherName:``,motherName:``,phone:``,whatsappNumber:``,email:``,targetClass:``,city:``,state:``,previousSchool:``,message:``,preferredContactTime:``,consent:!1}),[a,o]=(0,F.useState)(!1),[s,c]=(0,F.useState)(``),[l,u]=(0,F.useState)(``);if(!e)return null;let d=e=>{let{name:t,value:n,type:r,checked:a}=e.target;i(e=>({...e,[t]:r===`checkbox`?a:n}))},f=async e=>{if(e.preventDefault(),c(``),u(``),!r.studentName||!r.parentName||!r.fatherName||!r.phone||!r.whatsappNumber||!r.targetClass||!r.city||!r.state||!r.message||!r.consent){c(`Please fill in all mandatory fields and accept the consent conditions.`);return}try{o(!0);let e=await P.post(`/api/enquiries`,r);e.data.success&&(So({particleCount:100,spread:70,origin:{y:.6}}),u(e.data.message||`Admission enquiry submitted successfully!`),setTimeout(()=>{i({studentName:``,parentName:``,fatherName:``,motherName:``,phone:``,whatsappNumber:``,email:``,targetClass:``,city:``,state:``,previousSchool:``,message:``,preferredContactTime:``,consent:!1}),u(``),t()},3e3))}catch(e){c(e.response?.data?.message||`Server connection failed. Try again.`)}finally{o(!1)}},p=n?.schoolName||`Oakridge International School`;return(0,W.jsxs)(`div`,{className:`modal-overlay`,onClick:t,children:[(0,W.jsxs)(`div`,{className:`modal-box glass-panel modal-lg`,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`modal-header`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h3`,{className:`modal-title`,children:`Official Admission Enquiry`}),(0,W.jsxs)(`p`,{className:`text-xs text-muted mt-1`,children:[`Submit parameters for `,p,` admissions`]})]}),(0,W.jsx)(`button`,{className:`modal-close-btn`,onClick:t,"aria-label":`Close modal`,children:`×`})]}),(0,W.jsxs)(`div`,{className:`modal-body`,children:[s&&(0,W.jsxs)(`div`,{className:`alert-box alert-error`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`error_outline`}),(0,W.jsx)(`span`,{children:s})]}),l&&(0,W.jsxs)(`div`,{className:`alert-box alert-success`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`check_circle`}),(0,W.jsx)(`span`,{children:l})]}),(0,W.jsxs)(`form`,{onSubmit:f,className:`admission-form`,children:[(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`studentName`,children:`Student Full Name *`}),(0,W.jsx)(`input`,{type:`text`,name:`studentName`,id:`studentName`,className:`form-input`,placeholder:`Enter student's name`,value:r.studentName,onChange:d,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`parentName`,children:`Parent / Guardian Name *`}),(0,W.jsx)(`input`,{type:`text`,name:`parentName`,id:`parentName`,className:`form-input`,placeholder:`Enter parent's name`,value:r.parentName,onChange:d,required:!0})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`fatherName`,children:`Father's Name *`}),(0,W.jsx)(`input`,{type:`text`,name:`fatherName`,id:`fatherName`,className:`form-input`,placeholder:`Enter father's name`,value:r.fatherName,onChange:d,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`motherName`,children:`Mother's Name (Optional)`}),(0,W.jsx)(`input`,{type:`text`,name:`motherName`,id:`motherName`,className:`form-input`,placeholder:`Enter mother's name`,value:r.motherName,onChange:d})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`phone`,children:`Mobile Number *`}),(0,W.jsx)(`input`,{type:`tel`,name:`phone`,id:`phone`,className:`form-input`,placeholder:`e.g. +91 99999 88888`,value:r.phone,onChange:d,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`whatsappNumber`,children:`WhatsApp Number *`}),(0,W.jsx)(`input`,{type:`tel`,name:`whatsappNumber`,id:`whatsappNumber`,className:`form-input`,placeholder:`e.g. +91 99999 88888`,value:r.whatsappNumber,onChange:d,required:!0})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`email`,children:`Email Address`}),(0,W.jsx)(`input`,{type:`email`,name:`email`,id:`email`,className:`form-input`,placeholder:`parent@example.com`,value:r.email,onChange:d})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`targetClass`,children:`Class Applying For *`}),(0,W.jsxs)(`select`,{name:`targetClass`,id:`targetClass`,className:`form-input select-styled`,value:r.targetClass,onChange:d,required:!0,children:[(0,W.jsx)(`option`,{value:``,children:`-- Select Grade --`}),(0,W.jsx)(`option`,{value:`Kindergarten`,children:`Kindergarten`}),(0,W.jsx)(`option`,{value:`Grades 1 - 5`,children:`Primary (Grades 1 - 5)`}),(0,W.jsx)(`option`,{value:`Grades 6 - 8`,children:`Middle School (Grades 6 - 8)`}),(0,W.jsx)(`option`,{value:`Grade 9`,children:`Grade 9`}),(0,W.jsx)(`option`,{value:`Grade 10`,children:`Grade 10`}),(0,W.jsx)(`option`,{value:`Grade 11 (PCM)`,children:`Grade 11 - Science (PCM)`}),(0,W.jsx)(`option`,{value:`Grade 11 (PCB)`,children:`Grade 11 - Science (PCB)`}),(0,W.jsx)(`option`,{value:`Grade 11 (Commerce)`,children:`Grade 11 - Commerce`}),(0,W.jsx)(`option`,{value:`Grade 11 (Humanities)`,children:`Grade 11 - Humanities`}),(0,W.jsx)(`option`,{value:`Grade 12`,children:`Grade 12`})]})]})]}),(0,W.jsxs)(`div`,{className:`grid-3`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`city`,children:`City *`}),(0,W.jsx)(`input`,{type:`text`,name:`city`,id:`city`,className:`form-input`,placeholder:`Enter city`,value:r.city,onChange:d,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`state`,children:`State *`}),(0,W.jsx)(`input`,{type:`text`,name:`state`,id:`state`,className:`form-input`,placeholder:`Enter state`,value:r.state,onChange:d,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`previousSchool`,children:`Previous School (Optional)`}),(0,W.jsx)(`input`,{type:`text`,name:`previousSchool`,id:`previousSchool`,className:`form-input`,placeholder:`Enter previous school`,value:r.previousSchool,onChange:d})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`preferredContactTime`,children:`Preferred Contact Time (Optional)`}),(0,W.jsx)(`input`,{type:`text`,name:`preferredContactTime`,id:`preferredContactTime`,className:`form-input`,placeholder:`e.g. 10:00 AM - 1:00 PM, or Evening`,value:r.preferredContactTime,onChange:d})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`message`,children:`Message / Queries *`}),(0,W.jsx)(`textarea`,{name:`message`,id:`message`,className:`form-input`,placeholder:`Please describe any specific learning requirements, streams details, hostel facilities needed...`,value:r.message,onChange:d,required:!0})]}),(0,W.jsx)(`div`,{className:`form-group flex-row`,children:(0,W.jsxs)(`label`,{className:`checkbox-wrap`,children:[(0,W.jsx)(`input`,{type:`checkbox`,name:`consent`,checked:r.consent,onChange:d,required:!0}),(0,W.jsx)(`span`,{className:`text-xs text-muted leading-snug`,children:`I hereby declare that all the information provided above is true to my knowledge and I consent to the school admissions board contacting me regarding this application. *`})]})}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full mt-10`,disabled:a||l!==``,children:a?`Submitting Form...`:l===``?`Submit Admission Request`:`Submitted!`})]})]})]}),(0,W.jsx)(`style`,{children:`
        .modal-lg {
          max-width: 750px !important;
        }
        .admission-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .flex-row {
          flex-direction: row !important;
          align-items: flex-start;
        }
        .checkbox-wrap {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          cursor: pointer;
        }
        .checkbox-wrap input {
          margin-top: 3px;
          width: 16px;
          height: 16px;
          accent-color: var(--primary);
        }
        .select-styled {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 18px center;
          background-size: 18px;
          padding-right: 40px;
        }
        .alert-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          border-radius: var(--radius-md);
          margin-bottom: 20px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.4;
        }
        .alert-success {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #047857;
        }
        .alert-error {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #b91c1c;
        }
      `})]})}function wo({title:e,description:t,schemaType:n=`EducationalOrganization`}){let{settings:r}=ho(),i=r?.schoolName||`Oakridge International School`,a=r?.address||``,o=r?.phone||``,s=r?.email||``,c=r?.logoUrl||``,l=e?`${e} | ${i}`:`${i} – Excellence in Education`,u=t||r?.aboutUs||`Welcome to our premium school offering world-class co-educational learning systems.`;return(0,F.useEffect)(()=>{document.title=l;let e=document.querySelector(`meta[name="description"]`);e||(e=document.createElement(`meta`),e.name=`description`,document.head.appendChild(e)),e.content=u;let t=document.querySelector(`meta[property="og:title"]`);t||(t=document.createElement(`meta`),t.setAttribute(`property`,`og:title`),document.head.appendChild(t)),t.content=l;let r=document.querySelector(`meta[property="og:description"]`);r||(r=document.createElement(`meta`),r.setAttribute(`property`,`og:description`),document.head.appendChild(r)),r.content=u;let d=document.querySelector(`meta[property="og:image"]`);d||(d=document.createElement(`meta`),d.setAttribute(`property`,`og:image`),document.head.appendChild(d)),d.content=c||`https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800`;let f=document.getElementById(`jsonld-seo-schema`);f||(f=document.createElement(`script`),f.type=`application/ld+json`,f.id=`jsonld-seo-schema`,document.head.appendChild(f));let p={"@context":`https://schema.org`,"@type":n,name:i,url:window.location.origin,logo:c||`https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800`,contactPoint:{"@type":`ContactPoint`,telephone:o,contactType:`admissions office`,email:s},address:{"@type":`PostalAddress`,streetAddress:a}};return f.text=JSON.stringify(p),()=>{}},[l,u,i,a,o,s,c,n]),null}function To(){return(0,W.jsxs)(`div`,{className:`skeleton-card`,children:[(0,W.jsx)(`div`,{className:`skeleton-image skeleton-box`}),(0,W.jsxs)(`div`,{className:`skeleton-content`,children:[(0,W.jsx)(`div`,{className:`skeleton-line skeleton-title skeleton-box`}),(0,W.jsx)(`div`,{className:`skeleton-line skeleton-body skeleton-box`}),(0,W.jsx)(`div`,{className:`skeleton-line skeleton-body-short skeleton-box`})]}),(0,W.jsx)(`style`,{children:`
        .skeleton-card {
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-light);
          background: var(--bg-surface);
          overflow: hidden;
          padding-bottom: 24px;
        }
        .skeleton-image {
          width: 100%;
          aspect-ratio: 16/10;
        }
        .skeleton-content {
          padding: 24px 20px 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .skeleton-line {
          height: 14px;
          border-radius: var(--radius-sm);
        }
        .skeleton-title {
          height: 20px;
          width: 60%;
          margin-bottom: 8px;
        }
        .skeleton-body {
          width: 90%;
        }
        .skeleton-body-short {
          width: 40%;
        }
      `})]})}function Eo({count:e=3}){return(0,W.jsx)(`div`,{className:`grid-3`,children:Array.from({length:e}).map((e,t)=>(0,W.jsx)(To,{},t))})}function Do(){let{settings:e,openAdmissionModal:t}=ho(),[n,r]=(0,F.useState)([]),[i,a]=(0,F.useState)([]),[o,s]=(0,F.useState)([]),[c,l]=(0,F.useState)(!0),[u,d]=(0,F.useState)(null),[f,p]=(0,F.useState)(null);e?.schoolName;let m=e?.aboutUs||`We deliver CBSE/ICSE aligned courses focusing on science, maths, arts, and robotics in a green, state-of-the-art campus.`,h=e?.principalName||`Dr. Evelyn Sterling`,g=e?.principalMessage||`Welcome to our generic school platform. We build strong global leaders through academic excellence and personal growth.`,_=e?.principalPhotoUrl||`https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600`;(0,F.useEffect)(()=>{(async()=>{try{l(!0);let[e,t,n]=await Promise.all([P.get(`/api/announcements`),P.get(`/api/teachers`),P.get(`/api/gallery`)]);e.data.success&&r(e.data.data.slice(0,3)),t.data.success&&a(t.data.data.slice(0,4)),n.data.success&&s(n.data.data.slice(0,4))}catch(e){console.error(`Home Page Data Fetching Error:`,e)}finally{l(!1)}})()},[]);let v=e=>{d(t=>t===e?null:e)},y=e=>{p(e)},b=()=>{p(null)};return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{title:``,description:m}),(0,W.jsxs)(`section`,{className:`hero-section`,children:[(0,W.jsxs)(`div`,{className:`hero-bubble-wrapper`,children:[(0,W.jsx)(`div`,{className:`hero-bubble`,style:{width:`400px`,height:`400px`,top:`-10%`,left:`-5%`}}),(0,W.jsx)(`div`,{className:`hero-bubble`,style:{width:`600px`,height:`600px`,bottom:`-20%`,right:`-10%`}})]}),(0,W.jsxs)(`div`,{className:`container hero-container animate-fade`,children:[(0,W.jsxs)(`div`,{className:`hero-content-block`,children:[e?.admissionsOpen&&(0,W.jsxs)(`span`,{className:`hero-badge animate-pulse-badge`,children:[(0,W.jsx)(`span`,{className:`badge-dot`}),` Admissions Open 2026-27`]}),(0,W.jsx)(`h1`,{className:`hero-title`,children:`Shaping Thinkers. Nurturing Leaders.`}),(0,W.jsx)(`p`,{className:`hero-desc`,children:m}),(0,W.jsxs)(`div`,{className:`hero-cta-row`,children:[(0,W.jsx)(`button`,{onClick:t,className:`btn btn-primary`,children:`Apply Online`}),(0,W.jsx)(B,{to:`/about`,className:`btn btn-secondary`,children:`Explore Academy →`})]})]}),(0,W.jsx)(`div`,{className:`hero-image-block`,children:(0,W.jsx)(`div`,{className:`hero-image-mask`,children:(0,W.jsx)(`img`,{src:`https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800`,alt:`Students studying on campus`,className:`hero-main-img`})})})]})]}),(0,W.jsx)(`section`,{className:`stats-section`,children:(0,W.jsxs)(`div`,{className:`container stats-grid`,children:[(0,W.jsxs)(`div`,{className:`stat-card glass-card`,children:[(0,W.jsx)(`div`,{className:`stat-value`,children:`15+`}),(0,W.jsx)(`div`,{className:`stat-label`,children:`Years of Legacy`})]}),(0,W.jsxs)(`div`,{className:`stat-card glass-card`,children:[(0,W.jsx)(`div`,{className:`stat-value`,children:`1,500+`}),(0,W.jsx)(`div`,{className:`stat-label`,children:`Active Scholars`})]}),(0,W.jsxs)(`div`,{className:`stat-card glass-card`,children:[(0,W.jsx)(`div`,{className:`stat-value`,children:`120+`}),(0,W.jsx)(`div`,{className:`stat-label`,children:`Elite Educators`})]}),(0,W.jsxs)(`div`,{className:`stat-card glass-card`,children:[(0,W.jsx)(`div`,{className:`stat-value`,children:`100%`}),(0,W.jsx)(`div`,{className:`stat-label`,children:`Board Success Rate`})]})]})}),(0,W.jsx)(`section`,{className:`principal-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container principal-grid`,children:[(0,W.jsx)(`div`,{className:`principal-image-wrap`,children:(0,W.jsxs)(`div`,{className:`principal-frame`,children:[(0,W.jsx)(`img`,{src:_,alt:h,className:`principal-photo`}),(0,W.jsxs)(`div`,{className:`principal-name-tag`,children:[(0,W.jsx)(`h4`,{children:h}),(0,W.jsx)(`p`,{children:`Principal Director`})]})]})}),(0,W.jsxs)(`div`,{className:`principal-content-wrap`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Leadership Message`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Nurturing a Vision of Academic Excellence`}),(0,W.jsxs)(`p`,{className:`principal-text`,children:[`"`,g,`"`]}),(0,W.jsxs)(`div`,{className:`principal-signature-block`,children:[(0,W.jsx)(`p`,{className:`signature-name`,children:h}),(0,W.jsx)(`p`,{className:`signature-title`,children:`Principal, Ed.D.`})]})]})]})}),(0,W.jsx)(`section`,{className:`facilities-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container`,children:[(0,W.jsxs)(`div`,{className:`text-center-wrapper`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`World-class infrastructure`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Designed for Holistic Learning`}),(0,W.jsx)(`p`,{className:`section-desc`,children:`We offer modern, state-of-the-art facilities to foster academic growth, creativity, physical education, and robotics.`})]}),(0,W.jsx)(`div`,{className:`grid-4`,children:[{icon:`science`,name:`Advanced Labs`,desc:`State-of-the-art Physics, Chemistry, Biology and robotics equipment.`},{icon:`menu_book`,name:`Digital Library`,desc:`Over 25,000 physical volumes and direct logs to global research journals.`},{icon:`sports_soccer`,name:`Elite Sports Complex`,desc:`Full football field, synthetic running tracks, and indoor basketball court.`},{icon:`palette`,name:`Performing Arts Center`,desc:`Sound-proof music chambers, drama theaters, and art studios.`}].map((e,t)=>(0,W.jsxs)(`div`,{className:`facility-card glass-card`,children:[(0,W.jsx)(`div`,{className:`facility-icon-wrap`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:e.icon})}),(0,W.jsx)(`h3`,{className:`facility-name`,children:e.name}),(0,W.jsx)(`p`,{className:`facility-desc`,children:e.desc})]},t))})]})}),(0,W.jsx)(`section`,{className:`announcements-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container`,children:[(0,W.jsxs)(`div`,{className:`section-header-row`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`section-subtitle font-bold text-primary`,children:`Notice Board`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Latest School Announcements`})]}),(0,W.jsx)(B,{to:`/about`,className:`btn btn-secondary btn-sm`,children:`All News`})]}),c?(0,W.jsx)(Eo,{count:3}):n.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`info`}),(0,W.jsx)(`p`,{children:`No active announcements found at this time.`})]}):(0,W.jsx)(`div`,{className:`grid-3`,children:n.map(e=>(0,W.jsxs)(`article`,{className:`ann-card glass-card ${e.pinned?`ann-pinned`:``}`,children:[(0,W.jsxs)(`div`,{className:`ann-header`,children:[(0,W.jsx)(`span`,{className:`ann-category`,children:e.cat}),(0,W.jsxs)(`span`,{className:`ann-time`,children:[e.date,` `,e.time]})]}),(0,W.jsx)(`h3`,{className:`ann-title`,children:e.title}),(0,W.jsx)(`p`,{className:`ann-desc`,children:e.desc}),e.link&&(0,W.jsxs)(`a`,{href:e.link,className:`ann-link`,children:[e.linkText||`Read More`,` `,(0,W.jsx)(`span`,{className:`material-icons`,children:`arrow_forward`})]})]},e._id))})]})}),(0,W.jsx)(`section`,{className:`teachers-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container`,children:[(0,W.jsxs)(`div`,{className:`text-center-wrapper`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Academic Team`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Meet Our Senior Faculty`}),(0,W.jsx)(`p`,{className:`section-desc`,children:`Dedicated educators and curriculum experts committed to training global thinkers and leaders.`})]}),c?(0,W.jsx)(Eo,{count:4}):i.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`people`}),(0,W.jsx)(`p`,{children:`Faculty details are being uploaded. Please check back later.`})]}):(0,W.jsx)(`div`,{className:`grid-4`,children:i.map(e=>(0,W.jsxs)(`div`,{className:`teacher-card glass-card`,children:[(0,W.jsx)(`div`,{className:`teacher-img-wrap`,children:(0,W.jsx)(`img`,{src:e.photoUrl||`https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300`,alt:e.name,className:`teacher-photo`,onError:e=>{e.target.src=`https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300`}})}),(0,W.jsxs)(`div`,{className:`teacher-details`,children:[(0,W.jsx)(`h3`,{className:`teacher-name`,children:e.name}),(0,W.jsxs)(`p`,{className:`teacher-subject`,children:[e.subject,` • `,(0,W.jsx)(`span`,{className:`text-muted`,children:e.designation})]}),(0,W.jsx)(`p`,{className:`teacher-qual`,children:e.qualification})]})]},e._id))})]})}),(0,W.jsx)(`section`,{className:`gallery-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container`,children:[(0,W.jsxs)(`div`,{className:`section-header-row`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Visual Tour`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Life on Campus`})]}),(0,W.jsx)(B,{to:`/gallery`,className:`btn btn-secondary btn-sm`,children:`Full Gallery`})]}),c?(0,W.jsx)(Eo,{count:4}):o.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`photo_library`}),(0,W.jsx)(`p`,{children:`Photo assets are currently being updated.`})]}):(0,W.jsx)(`div`,{className:`grid-4`,children:o.map(e=>(0,W.jsxs)(`div`,{className:`gallery-preview-item glass-card`,onClick:()=>y(e.url),children:[(0,W.jsx)(`img`,{src:e.url,alt:e.caption,className:`gallery-thumb`}),(0,W.jsxs)(`div`,{className:`gallery-caption-overlay`,children:[(0,W.jsx)(`span`,{className:`caption-title`,children:e.caption}),(0,W.jsx)(`span`,{className:`caption-sub`,children:e.sub})]})]},e._id))})]})}),(0,W.jsx)(`section`,{className:`testimonials-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container`,children:[(0,W.jsxs)(`div`,{className:`text-center-wrapper`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Testimonials`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`What Our Community Says`})]}),(0,W.jsx)(`div`,{className:`grid-2`,children:[{text:`Choosing Oakridge was the best decision for my daughter. The school is not just about books; the research labs and debate clubs helped her secure admissions at a top university abroad.`,author:`Mr. Rajeev Mehta`,role:`Parent of Alumna (Grade 12)`,avatar:`https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150`},{text:`The tech integration, smart boards, and robotics training here are amazing. The teachers support every student's learning speed individually. It feels like a futuristic learning environment.`,author:`Ananya Goel`,role:`Class 11 Student (STEM)`,avatar:`https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150`}].map((e,t)=>(0,W.jsxs)(`div`,{className:`testimonial-card glass-card`,children:[(0,W.jsx)(`div`,{className:`testimonial-quotes`,children:`“`}),(0,W.jsx)(`p`,{className:`testimonial-text`,children:e.text}),(0,W.jsxs)(`div`,{className:`testimonial-author`,children:[(0,W.jsx)(`img`,{src:e.avatar,alt:e.author,className:`testimonial-avatar`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`testimonial-name`,children:e.author}),(0,W.jsx)(`span`,{className:`testimonial-role`,children:e.role})]})]})]},t))})]})}),(0,W.jsx)(`section`,{className:`faq-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container faq-container-width`,children:[(0,W.jsxs)(`div`,{className:`text-center-wrapper`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Information desk`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Frequently Asked Questions`})]}),(0,W.jsx)(`div`,{className:`faq-list glass-card`,children:[{q:`What is the teacher-to-student ratio at Oakridge?`,a:`We maintain a strict 12:1 student-to-teacher ratio to ensure personalized guidance, active class participation, and focused performance monitoring for every scholar.`},{q:`Are admission transfers allowed mid-term?`,a:`Yes, mid-term admission transfers are accepted subject to vacancy in the respective grades, credit matching of preceding curricula, and evaluation results.`},{q:`Does the school provide transport facilities?`,a:`Oakridge offers GPS-tracked bus transport facilities across major neighborhoods. Every vehicle is staffed with experienced drivers, conductors, and guards.`}].map((e,t)=>(0,W.jsxs)(`div`,{className:`faq-item`,children:[(0,W.jsxs)(`div`,{className:`faq-question`,onClick:()=>v(t),children:[(0,W.jsx)(`span`,{children:e.q}),(0,W.jsx)(`span`,{className:`material-icons`,children:u===t?`expand_less`:`expand_more`})]}),(0,W.jsx)(`div`,{className:`faq-answer ${u===t?`open`:``}`,children:(0,W.jsx)(`p`,{children:e.a})})]},t))})]})}),f&&(0,W.jsxs)(`div`,{className:`lightbox-overlay`,onClick:b,children:[(0,W.jsx)(`button`,{className:`lightbox-close`,onClick:b,children:`×`}),(0,W.jsx)(`img`,{src:f,alt:`Enlarged Campus View`,className:`lightbox-image`})]}),(0,W.jsx)(`style`,{children:`
        /* Hero Styling */
        .hero-section {
          position: relative;
          padding: 100px 0;
          overflow: hidden;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .hero-content-block {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .hero-badge {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          background: var(--primary-glow);
          border: 1px solid rgba(37, 99, 251, 0.3);
          color: var(--primary);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
          display: inline-block;
        }
        .animate-pulse-badge {
          animation: badge-pulsation 2s infinite;
        }
        @keyframes badge-pulsation {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 251, 0.4); }
          50% { box-shadow: 0 0 0 8px rgba(37, 99, 251, 0); }
        }
        .hero-title {
          font-size: 54px;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--text-main);
          line-height: 1.15;
        }
        .hero-desc {
          font-size: 18px;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .hero-cta-row {
          display: flex;
          gap: 16px;
          margin-top: 10px;
        }
        .hero-image-block {
          display: flex;
          justify-content: center;
        }
        .hero-image-mask {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-glow);
          transform: rotate(2deg);
          transition: transform var(--transition-spring);
          border: 4px solid var(--bg-surface);
        }
        .hero-image-mask:hover {
          transform: rotate(0deg) scale(1.02);
        }
        .hero-main-img {
          width: 100%;
          height: auto;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-badge {
            align-self: center;
          }
          .hero-title {
            font-size: 40px;
          }
          .hero-cta-row {
            justify-content: center;
          }
          .hero-image-block {
            margin-top: 40px;
          }
        }

        /* Stats Grid */
        .stats-section {
          margin-top: -40px;
          position: relative;
          z-index: 10;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 820px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Principal Section */
        .principal-section {
          background: var(--bg-surface-glass);
          border-top: 1px solid var(--border-glass);
          border-bottom: 1px solid var(--border-glass);
        }
        .principal-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 60px;
          align-items: center;
        }
        .principal-image-wrap {
          display: flex;
          justify-content: center;
        }
        .principal-frame {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-medium);
          border: 4px solid var(--bg-surface);
        }
        .principal-photo {
          width: 100%;
          max-width: 360px;
          height: auto;
          object-fit: cover;
          display: block;
        }
        .principal-name-tag {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%);
          color: white;
          padding: 20px;
          text-align: center;
        }
        .principal-name-tag h4 {
          color: white;
          font-weight: 700;
        }
        .principal-name-tag p {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 700;
          margin-top: 2px;
        }
        .principal-content-wrap {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .principal-text {
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-secondary);
          font-style: italic;
        }
        .principal-signature-block {
          margin-top: 10px;
        }
        .signature-name {
          font-family: var(--font-display);
          font-weight: 800;
          color: var(--text-main);
        }
        .signature-title {
          font-size: 12px;
          color: var(--text-muted);
        }
        @media (max-width: 820px) {
          .principal-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        /* Generic Section Headings */
        .text-center-wrapper {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 50px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .section-subtitle {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--primary);
          font-weight: 800;
        }
        .section-title {
          font-size: 36px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }
        .section-desc {
          color: var(--text-secondary);
          font-size: 15px;
        }

        /* Facility Cards */
        .facility-card {
          padding: 30px 24px;
          text-align: center;
        }
        .facility-icon-wrap {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-md);
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .facility-name {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .facility-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* Section Header Row (For Grid with Action triggers) */
        .section-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 50px;
          flex-wrap: wrap;
          gap: 20px;
        }

        /* Announcement Cards */
        .ann-card {
          padding: 28px;
          border-left: 4px solid transparent;
        }
        .ann-pinned {
          border-left-color: var(--primary);
          background: linear-gradient(135deg, var(--bg-surface-glass) 80%, var(--primary-glow) 100%);
        }
        .ann-header {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: 16px;
          text-transform: uppercase;
        }
        .ann-category {
          color: var(--primary);
        }
        .ann-title {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .ann-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .ann-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 700;
          color: var(--primary);
        }
        .ann-link .material-icons {
          font-size: 14px;
          transition: transform var(--transition-fast);
        }
        .ann-link:hover .material-icons {
          transform: translateX(4px);
        }

        /* Faculty Cards */
        .teacher-card {
          overflow: hidden;
          padding: 0 0 20px 0;
        }
        .teacher-img-wrap {
          aspect-ratio: 1/1;
          width: 100%;
          overflow: hidden;
          background: var(--border-light);
        }
        .teacher-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-spring);
        }
        .teacher-card:hover .teacher-photo {
          transform: scale(1.05);
        }
        .teacher-details {
          padding: 20px 20px 0;
          text-align: center;
        }
        .teacher-name {
          font-size: 16px;
          font-weight: 800;
        }
        .teacher-subject {
          font-size: 12px;
          font-weight: 600;
          color: var(--primary);
          margin: 4px 0 8px;
        }
        .teacher-qual {
          font-size: 11px;
          color: var(--text-muted);
        }

        /* Gallery Previews */
        .gallery-preview-item {
          aspect-ratio: 16/11;
          overflow: hidden;
          cursor: pointer;
          position: relative;
        }
        .gallery-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform var(--transition-normal);
        }
        .gallery-preview-item:hover .gallery-thumb {
          transform: scale(1.08);
          filter: brightness(0.65);
        }
        .gallery-caption-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 60%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 20px;
          opacity: 0;
          transition: opacity var(--transition-fast);
          pointer-events: none;
        }
        .gallery-preview-item:hover .gallery-caption-overlay {
          opacity: 1;
        }
        .caption-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 16px;
          color: white;
        }
        .caption-sub {
          font-size: 11px;
          color: var(--primary);
          font-weight: 700;
          margin-top: 2px;
        }

        /* FAQs layout spacing */
        .faq-container-width {
          max-width: 800px;
        }
        .faq-list {
          padding: 10px 30px;
        }

        /* Empty states */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 60px 24px;
          text-align: center;
          color: var(--text-muted);
        }
        .empty-state .material-icons {
          font-size: 40px;
          color: var(--border-light);
        }

        /* Lightbox overlays */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(11, 15, 25, 0.95);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }
        .lightbox-image {
          max-width: 100%;
          max-height: 85vh;
          object-fit: contain;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-medium);
          animation: modal-slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .lightbox-close {
          position: absolute;
          top: 30px; right: 30px;
          font-size: 44px;
          color: white;
          background: transparent;
          cursor: pointer;
        }
      `})]})}function Oo(){let{settings:e}=ho(),t=e?.schoolName||`Oakridge International School`,n=e?.aboutUs||`We deliver CBSE/ICSE aligned courses focusing on science, maths, arts, and robotics.`,r=e?.history||`Established in 2011, Oakridge was founded with a vision to redefine school schooling.`,i=e?.vision||`To build a community of innovative scholars, creative leaders, and compassionate citizens.`,a=e?.mission||`To provide adaptive technology-driven learning environments, maintain low teacher ratios, and encourage experiential growth.`;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{title:`About Our Academy`,description:n}),(0,W.jsx)(`section`,{className:`about-hero`,children:(0,W.jsxs)(`div`,{className:`container animate-slide`,children:[(0,W.jsx)(`span`,{className:`subtitle`,children:`Discover Our Legacy`}),(0,W.jsxs)(`h1`,{className:`title`,children:[`About `,t]}),(0,W.jsx)(`p`,{className:`description`,children:`Dedicated to cultivating academic leaders, creative thinkers, and global scholars.`})]})}),(0,W.jsx)(`section`,{className:`about-details section-padding`,children:(0,W.jsxs)(`div`,{className:`container details-grid`,children:[(0,W.jsxs)(`div`,{className:`details-text`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Since 2011`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`Our History & Legacy`}),(0,W.jsx)(`p`,{className:`paragraph`,children:r}),(0,W.jsx)(`p`,{className:`paragraph`,children:n})]}),(0,W.jsx)(`div`,{className:`details-card-block`,children:(0,W.jsx)(`div`,{className:`details-image-mask`,children:(0,W.jsx)(`img`,{src:`https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800`,alt:`School Main Campus Building`,className:`details-img`})})})]})}),(0,W.jsx)(`section`,{className:`vision-mission-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container vision-grid`,children:[(0,W.jsxs)(`div`,{className:`vision-card glass-card`,children:[(0,W.jsx)(`div`,{className:`card-icon-circle`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`visibility`})}),(0,W.jsx)(`h3`,{children:`Our Vision`}),(0,W.jsx)(`p`,{children:i})]}),(0,W.jsxs)(`div`,{className:`vision-card glass-card`,children:[(0,W.jsx)(`div`,{className:`card-icon-circle`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`track_changes`})}),(0,W.jsx)(`h3`,{children:`Our Mission`}),(0,W.jsx)(`p`,{children:a})]})]})}),(0,W.jsx)(`section`,{className:`core-values-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container`,children:[(0,W.jsxs)(`div`,{className:`text-center-wrapper`,children:[(0,W.jsx)(`span`,{className:`section-subtitle`,children:`Core Pillars`}),(0,W.jsx)(`h2`,{className:`section-title`,children:`What Defines Our Culture`})]}),(0,W.jsxs)(`div`,{className:`grid-3`,children:[(0,W.jsxs)(`div`,{className:`value-item glass-card`,children:[(0,W.jsx)(`span`,{className:`val-num`,children:`01`}),(0,W.jsx)(`h4`,{children:`Intellectual Integrity`}),(0,W.jsx)(`p`,{children:`Promoting honesty, rigorous scientific inquiry, and independent analytical reasoning in every grade.`})]}),(0,W.jsxs)(`div`,{className:`value-item glass-card`,children:[(0,W.jsx)(`span`,{className:`val-num`,children:`02`}),(0,W.jsx)(`h4`,{children:`Global Citizenship`}),(0,W.jsx)(`p`,{children:`Encouraging cultural empathy, environmental awareness, and active civic responsibility in our students.`})]}),(0,W.jsxs)(`div`,{className:`value-item glass-card`,children:[(0,W.jsx)(`span`,{className:`val-num`,children:`03`}),(0,W.jsx)(`h4`,{children:`Adaptive Innovation`}),(0,W.jsx)(`p`,{children:`Harnessing digital tools, robotics labs, and smart classrooms to prepare scholars for a tech-driven future.`})]})]})]})}),(0,W.jsx)(`style`,{children:`
        .about-hero {
          background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-app) 100%);
          padding: 80px 0;
          border-bottom: 1px solid var(--border-light);
          text-align: center;
        }
        .about-hero .subtitle {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .about-hero .title {
          font-size: 44px;
          font-weight: 900;
          color: var(--text-main);
          margin: 12px 0 16px;
        }
        .about-hero .description {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 16px;
        }

        /* History details block */
        .details-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }
        .details-text {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .paragraph {
          font-size: 15px;
          line-height: 1.7;
          color: var(--text-secondary);
        }
        .details-image-mask {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-medium);
          border: 4px solid var(--bg-surface);
        }
        .details-img {
          width: 100%;
          height: auto;
          display: block;
        }
        @media (max-width: 820px) {
          .details-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        /* Vision & Mission section */
        .vision-mission-section {
          background: var(--bg-surface-glass);
          border-top: 1px solid var(--border-glass);
          border-bottom: 1px solid var(--border-glass);
        }
        .vision-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }
        .vision-card {
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .card-icon-circle {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .vision-card h3 {
          font-size: 22px;
          font-weight: 800;
        }
        .vision-card p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        @media (max-width: 768px) {
          .vision-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Core values list */
        .value-item {
          padding: 36px 30px;
          position: relative;
        }
        .val-num {
          font-size: 32px;
          font-weight: 900;
          color: var(--primary-glow);
          display: block;
          margin-bottom: 16px;
          font-family: var(--font-display);
        }
        .value-item h4 {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 12px;
        }
        .value-item p {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `})]})}function ko(){let{settings:e}=ho(),[t,n]=(0,F.useState)({studentName:``,parentName:``,phone:``,email:``,targetClass:``,message:``}),[r,i]=(0,F.useState)(!1),[a,o]=(0,F.useState)(null),s=e?.schoolName||`Oakridge International School`,c=e?.address||`452 Crestview Parkway, Academic Heights, New Delhi`,l=e?.phone||`+91 11 4321 8765`,u=e?.email||`admissions@oakridgeinternational.edu`,d=e?.emergencyNumber||`+91 98888 77777`,f=e?.workingHours||`Mon - Fri: 7:30 AM - 2:30 PM`,p=e?.mapsUrl||``,m=e=>{let{name:t,value:r}=e.target;n(e=>({...e,[t]:r}))};return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{title:`Contact Admissions`,description:`Contact ${s} office. Submit an online student admission enquiry.`}),(0,W.jsx)(`section`,{className:`contact-hero`,children:(0,W.jsxs)(`div`,{className:`container animate-slide`,children:[(0,W.jsx)(`span`,{className:`subtitle font-bold text-primary`,children:`Admission Portal`}),(0,W.jsx)(`h1`,{className:`title`,children:`Get In Touch`}),(0,W.jsx)(`p`,{className:`description`,children:`Have queries regarding admissions, fee structures, or campus facilities? Submit the form below or visit our office.`})]})}),(0,W.jsx)(`section`,{className:`contact-section section-padding`,children:(0,W.jsxs)(`div`,{className:`container contact-grid`,children:[(0,W.jsxs)(`div`,{className:`contact-info-col`,children:[(0,W.jsx)(`h2`,{className:`section-title mb-6`,children:`Contact Information`}),(0,W.jsxs)(`div`,{className:`info-cards-list`,children:[(0,W.jsxs)(`div`,{className:`info-card-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons info-card-icon`,children:`location_on`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Campus Address`}),(0,W.jsx)(`p`,{children:c})]})]}),(0,W.jsxs)(`div`,{className:`info-card-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons info-card-icon`,children:`phone`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Main Office numbers`}),(0,W.jsx)(`p`,{children:l}),d&&(0,W.jsxs)(`p`,{className:`text-red font-semibold`,children:[`Emergency Desk: `,d]})]})]}),(0,W.jsxs)(`div`,{className:`info-card-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons info-card-icon`,children:`email`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Office Emails`}),(0,W.jsx)(`p`,{children:u})]})]}),(0,W.jsxs)(`div`,{className:`info-card-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons info-card-icon`,children:`schedule`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h4`,{children:`Working Hours`}),(0,W.jsx)(`p`,{children:f})]})]})]}),p&&(0,W.jsx)(`div`,{className:`contact-map-wrapper glass-card`,children:(0,W.jsx)(`iframe`,{title:`Detailed School Map`,src:p,className:`contact-map-frame`,allowFullScreen:``,loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`})})]}),(0,W.jsx)(`div`,{className:`contact-form-col`,children:(0,W.jsxs)(`div`,{className:`form-card glass-panel`,children:[(0,W.jsx)(`h3`,{className:`form-card-title`,children:`Admission Enquiry Form`}),(0,W.jsx)(`p`,{className:`form-card-subtitle`,children:`Fill in student parameters and our panel will reach out.`}),a&&(0,W.jsxs)(`div`,{className:`alert-box alert-${a.type}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:a.type===`success`?`check_circle`:`error`}),(0,W.jsx)(`span`,{children:a.msg})]}),(0,W.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),o(null),!t.studentName||!t.parentName||!t.phone||!t.message){o({type:`error`,msg:`Please fill in all mandatory fields.`});return}try{i(!0);let e=await P.post(`/api/enquiries`,t);e.data.success?(So({particleCount:80,spread:60,origin:{y:.8}}),o({type:`success`,msg:`Enquiry submitted successfully! Our administrative office will contact you soon.`}),n({studentName:``,parentName:``,phone:``,email:``,targetClass:``,message:``})):o({type:`error`,msg:e.data.message||`Submission failed. Please try again.`})}catch(e){o({type:`error`,msg:e.response?.data?.message||`Server connection error. Please try again later.`})}finally{i(!1)}},className:`enquiry-form`,children:[(0,W.jsxs)(`div`,{className:`grid-2 gap-small`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`studentName`,children:`Student Name *`}),(0,W.jsx)(`input`,{type:`text`,name:`studentName`,id:`studentName`,className:`form-input`,placeholder:`Enter student full name`,value:t.studentName,onChange:m,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`parentName`,children:`Parent / Guardian Name *`}),(0,W.jsx)(`input`,{type:`text`,name:`parentName`,id:`parentName`,className:`form-input`,placeholder:`Enter parent full name`,value:t.parentName,onChange:m,required:!0})]})]}),(0,W.jsxs)(`div`,{className:`grid-2 gap-small`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`phone`,children:`Phone Number *`}),(0,W.jsx)(`input`,{type:`tel`,name:`phone`,id:`phone`,className:`form-input`,placeholder:`e.g. +91 99999 88888`,value:t.phone,onChange:m,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`email`,children:`Email Address (Optional)`}),(0,W.jsx)(`input`,{type:`email`,name:`email`,id:`email`,className:`form-input`,placeholder:`parent@example.com`,value:t.email,onChange:m})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`targetClass`,children:`Target Grade / Class`}),(0,W.jsxs)(`select`,{name:`targetClass`,id:`targetClass`,className:`form-input select-styled`,value:t.targetClass,onChange:m,children:[(0,W.jsx)(`option`,{value:``,children:`-- Select Grade --`}),(0,W.jsx)(`option`,{value:`Kindergarten`,children:`Kindergarten`}),(0,W.jsx)(`option`,{value:`Grades 1 - 5`,children:`Primary (Grades 1 - 5)`}),(0,W.jsx)(`option`,{value:`Grades 6 - 8`,children:`Middle School (Grades 6 - 8)`}),(0,W.jsx)(`option`,{value:`Grade 9`,children:`Grade 9`}),(0,W.jsx)(`option`,{value:`Grade 10`,children:`Grade 10`}),(0,W.jsx)(`option`,{value:`Grade 11 (PCM)`,children:`Grade 11 - Science (PCM)`}),(0,W.jsx)(`option`,{value:`Grade 11 (PCB)`,children:`Grade 11 - Science (PCB)`}),(0,W.jsx)(`option`,{value:`Grade 11 (Commerce)`,children:`Grade 11 - Commerce`}),(0,W.jsx)(`option`,{value:`Grade 11 (Humanities)`,children:`Grade 11 - Humanities`}),(0,W.jsx)(`option`,{value:`Grade 12`,children:`Grade 12`})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`message`,children:`Your Message / Inquiry Details *`}),(0,W.jsx)(`textarea`,{name:`message`,id:`message`,className:`form-input`,placeholder:`Enter query details e.g., curriculum transfers, scholarships, board affiliations, hostel availability...`,value:t.message,onChange:m,required:!0})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full`,disabled:r,children:r?`Submitting Form...`:`Submit Enquiry`})]})]})})]})}),(0,W.jsx)(`style`,{children:`
        .contact-hero {
          background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-app) 100%);
          padding: 80px 0;
          border-bottom: 1px solid var(--border-light);
          text-align: center;
        }
        .contact-hero .subtitle {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .contact-hero .title {
          font-size: 44px;
          font-weight: 900;
          color: var(--text-main);
          margin: 12px 0 16px;
        }
        .contact-hero .description {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 16px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 50px;
          align-items: flex-start;
        }
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .info-cards-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 30px;
        }
        .info-card-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 20px 24px;
        }
        .info-card-icon {
          font-size: 24px;
          color: var(--primary);
          background: var(--primary-glow);
          padding: 10px;
          border-radius: var(--radius-md);
          flex-shrink: 0;
        }
        .info-card-item h4 {
          font-size: 15px;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .info-card-item p {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .text-red {
          color: #ef4444;
        }

        .contact-map-wrapper {
          height: 250px;
          overflow: hidden;
          padding: 4px;
        }
        .contact-map-frame {
          width: 100%;
          height: 100%;
          border: 0;
          border-radius: calc(var(--radius-lg) - 4px);
        }

        .form-card {
          padding: 40px;
          border-radius: var(--radius-lg);
        }
        .form-card-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 6px;
        }
        .form-card-subtitle {
          font-size: 13px;
          color: var(--text-muted);
          margin-bottom: 30px;
        }

        .gap-small {
          gap: 16px;
        }
        .select-styled {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 18px center;
          background-size: 18px;
          padding-right: 40px;
        }
        .w-full {
          width: 100%;
        }

        .alert-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          border-radius: var(--radius-md);
          margin-bottom: 24px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.5;
        }
        .alert-success {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #047857;
        }
        .alert-error {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #b91c1c;
        }
        .alert-box .material-icons {
          font-size: 20px;
          flex-shrink: 0;
        }
      `})]})}function Ao(){let{settings:e}=ho(),[t,n]=(0,F.useState)([]),[r,i]=(0,F.useState)(!0),[a,o]=(0,F.useState)(`All`),[s,c]=(0,F.useState)(null),l=e?.schoolName||`Oakridge International School`;(0,F.useEffect)(()=>{(async()=>{try{i(!0);let e=await P.get(`/api/gallery`);e.data.success&&n(e.data.data)}catch(e){console.error(`Failed to load gallery images:`,e)}finally{i(!1)}})()},[]);let u=[`All`,...new Set(t.map(e=>e.sub||`General`))],d=a===`All`?t:t.filter(e=>(e.sub||`General`)===a),f=e=>{let n=t.findIndex(t=>t.url===e);c(n)},p=()=>{c(null)};return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{title:`Photo Gallery`,description:`Take a visual campus tour of ${l}. Explore classrooms, play fields, laboratories, and student activities.`}),(0,W.jsx)(`section`,{className:`gallery-hero`,children:(0,W.jsxs)(`div`,{className:`container animate-slide`,children:[(0,W.jsx)(`span`,{className:`subtitle`,children:`Visual Tour`}),(0,W.jsx)(`h1`,{className:`title`,children:`Campus Gallery`}),(0,W.jsx)(`p`,{className:`description`,children:`Explore visual snapshots of our infrastructure, academic study spaces, robotics laboratories, and sports festivals.`})]})}),(0,W.jsx)(`section`,{className:`gallery-filter-section`,children:(0,W.jsx)(`div`,{className:`container filter-container`,children:u.map((e,t)=>(0,W.jsx)(`button`,{className:`filter-tab ${a===e?`active`:``}`,onClick:()=>o(e),children:e},t))})}),(0,W.jsx)(`section`,{className:`gallery-grid-section section-padding`,children:(0,W.jsx)(`div`,{className:`container`,children:r?(0,W.jsx)(Eo,{count:8}):d.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`photo_library`}),(0,W.jsx)(`p`,{children:`No images found in this category.`})]}):(0,W.jsx)(`div`,{className:`gallery-layout-grid animate-fade`,children:d.map(e=>(0,W.jsxs)(`div`,{className:`gallery-card glass-card`,onClick:()=>f(e.url),children:[(0,W.jsx)(`div`,{className:`gallery-image-wrap`,children:(0,W.jsx)(`img`,{src:e.url,alt:e.caption,loading:`lazy`,className:`gallery-image-asset`})}),(0,W.jsxs)(`div`,{className:`gallery-info-strip`,children:[(0,W.jsx)(`h4`,{children:e.caption}),(0,W.jsx)(`span`,{className:`sub-tag`,children:e.sub||`Campus Life`})]})]},e._id))})})}),s!==null&&(0,W.jsxs)(`div`,{className:`lightbox-overlay`,onClick:p,children:[(0,W.jsx)(`button`,{className:`lightbox-close`,onClick:p,children:`×`}),(0,W.jsx)(`button`,{className:`lightbox-nav lightbox-prev`,onClick:e=>{e.stopPropagation(),c(e=>(e-1+t.length)%t.length)},"aria-label":`Previous image`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`chevron_left`})}),(0,W.jsxs)(`div`,{className:`lightbox-content-box`,onClick:e=>e.stopPropagation(),children:[(0,W.jsx)(`img`,{src:t[s].url,alt:t[s].caption,className:`lightbox-main-img`}),(0,W.jsxs)(`div`,{className:`lightbox-meta-tag`,children:[(0,W.jsx)(`h3`,{children:t[s].caption}),(0,W.jsx)(`p`,{children:t[s].sub||`Campus Life`})]})]}),(0,W.jsx)(`button`,{className:`lightbox-nav lightbox-next`,onClick:e=>{e.stopPropagation(),c(e=>(e+1)%t.length)},"aria-label":`Next image`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`chevron_right`})})]}),(0,W.jsx)(`style`,{children:`
        .gallery-hero {
          background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-app) 100%);
          padding: 80px 0;
          border-bottom: 1px solid var(--border-light);
          text-align: center;
        }
        .gallery-hero .subtitle {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .gallery-hero .title {
          font-size: 44px;
          font-weight: 900;
          color: var(--text-main);
          margin: 12px 0 16px;
        }
        .gallery-hero .description {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 16px;
        }

        /* Filter Tab Bar */
        .gallery-filter-section {
          padding: 30px 0 10px;
        }
        .filter-container {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .filter-tab {
          padding: 10px 22px;
          border-radius: var(--radius-full);
          font-size: 13px;
          font-weight: 700;
          background: var(--bg-surface);
          border: 1.5px solid var(--border-light);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .filter-tab:hover,
        .filter-tab.active {
          background: var(--primary);
          color: var(--text-white);
          border-color: var(--primary);
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        /* Grid */
        .gallery-layout-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .gallery-card {
          cursor: pointer;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .gallery-image-wrap {
          aspect-ratio: 16/11;
          overflow: hidden;
          width: 100%;
          background: var(--border-light);
        }
        .gallery-image-asset {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform var(--transition-spring);
        }
        .gallery-card:hover .gallery-image-asset {
          transform: scale(1.05);
        }
        .gallery-info-strip {
          padding: 20px;
        }
        .gallery-info-strip h4 {
          font-size: 16px;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .sub-tag {
          font-size: 11px;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
        }

        /* Slideshow overlay */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(11, 15, 25, 0.96);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }
        .lightbox-content-box {
          max-width: 900px;
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.6);
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.05);
          animation: modal-slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          position: relative;
        }
        .lightbox-main-img {
          width: 100%;
          max-height: 70vh;
          object-fit: contain;
          display: block;
          background: #090d16;
        }
        .lightbox-meta-tag {
          background: #0f172a;
          padding: 24px 30px;
          color: white;
        }
        .lightbox-meta-tag h3 {
          color: white;
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .lightbox-meta-tag p {
          color: var(--primary);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
        }
        .lightbox-close {
          position: absolute;
          top: 30px; right: 30px;
          font-size: 44px;
          color: white;
          background: transparent;
          cursor: pointer;
          transition: transform var(--transition-fast);
        }
        .lightbox-close:hover {
          transform: scale(1.1);
        }
        .lightbox-nav {
          position: absolute;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          z-index: 10002;
        }
        .lightbox-nav:hover {
          background: var(--primary);
          border-color: var(--primary);
          transform: scale(1.1);
        }
        .lightbox-nav .material-icons {
          font-size: 32px;
        }
        .lightbox-prev {
          left: 40px;
        }
        .lightbox-next {
          right: 40px;
        }
        @media (max-width: 768px) {
          .lightbox-nav {
            width: 44px;
            height: 44px;
          }
          .lightbox-prev { left: 10px; }
          .lightbox-next { right: 10px; }
          .lightbox-overlay { padding: 10px; }
        }
      `})]})}function jo(){let{admin:e,login:t,loading:n}=vo(),{settings:r}=ho(),i=Fi(),[a,o]=(0,F.useState)(``),[s,c]=(0,F.useState)(``),[l,u]=(0,F.useState)(!1),[d,f]=(0,F.useState)(!1),[p,m]=(0,F.useState)(!1),[h,g]=(0,F.useState)(``);(0,F.useEffect)(()=>{!n&&e&&i(`/admin`)},[e,n,i]);let _=async e=>{if(e.preventDefault(),g(``),!a||!s){g(`Please enter both Admin ID and password.`);return}try{m(!0);let e=await t(a,s,l);e.success?i(`/admin`):g(e.message||`Invalid username or password.`)}catch{g(`Connection failed. Verify server status.`)}finally{m(!1)}},v=r?.schoolName||`School CMS`,y=r?.logoUrl||``;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{title:`Administration Workspace Login`,description:`Access the CMS Administration workspace console.`}),(0,W.jsx)(`div`,{className:`login-page-bg`,children:(0,W.jsx)(`div`,{className:`login-card-container`,children:(0,W.jsxs)(`div`,{className:`login-card glass-panel`,children:[(0,W.jsxs)(`div`,{className:`login-header`,children:[y?(0,W.jsx)(`img`,{src:y,alt:v,className:`login-logo`}):(0,W.jsx)(`span`,{className:`material-icons login-icon`,children:`admin_panel_settings`}),(0,W.jsx)(`h2`,{className:`login-title`,children:`Admin Console`}),(0,W.jsxs)(`p`,{className:`login-subtitle`,children:[`Configure & Manage `,v]})]}),h&&(0,W.jsxs)(`div`,{className:`login-error-alert animate-fade`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`error_outline`}),(0,W.jsx)(`span`,{children:h})]}),(0,W.jsxs)(`form`,{onSubmit:_,className:`login-form`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`username`,children:`Admin ID`}),(0,W.jsxs)(`div`,{className:`input-with-icon`,children:[(0,W.jsx)(`span`,{className:`material-icons input-icon`,children:`person`}),(0,W.jsx)(`input`,{type:`text`,id:`username`,placeholder:`Enter admin ID`,className:`form-input`,value:a,onChange:e=>o(e.target.value),required:!0,autoComplete:`off`})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`password`,children:`Security Password`}),(0,W.jsxs)(`div`,{className:`input-with-icon`,children:[(0,W.jsx)(`span`,{className:`material-icons input-icon`,children:`lock`}),(0,W.jsx)(`input`,{type:d?`text`:`password`,id:`password`,placeholder:`Enter security password`,className:`form-input`,value:s,onChange:e=>c(e.target.value),required:!0,autoComplete:`off`}),(0,W.jsx)(`button`,{type:`button`,className:`password-toggle-btn`,onClick:()=>f(e=>!e),"aria-label":d?`Hide password`:`Show password`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:d?`visibility_off`:`visibility`})})]})]}),(0,W.jsx)(`div`,{className:`login-options-row`,children:(0,W.jsxs)(`label`,{className:`checkbox-wrap`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:l,onChange:e=>u(e.target.checked)}),(0,W.jsx)(`span`,{children:`Remember Session`})]})}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary login-submit-btn`,disabled:p,children:p?`Authenticating...`:`Enter Console`})]})]})})}),(0,W.jsx)(`style`,{children:`
        .login-page-bg {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--bg-app) 0%, #06090f 100%);
          padding: 40px 24px;
        }
        .login-card-container {
          width: 100%;
          max-width: 440px;
        }
        .login-card {
          padding: 44px 40px;
          border-radius: var(--radius-lg);
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.4);
        }
        .login-header {
          text-align: center;
          margin-bottom: 36px;
        }
        .login-logo {
          height: 60px;
          width: auto;
          object-fit: contain;
          margin-bottom: 16px;
          filter: drop-shadow(0 0 16px var(--primary-glow));
        }
        .login-icon {
          font-size: 54px;
          color: var(--primary);
          display: block;
          margin-bottom: 16px;
          filter: drop-shadow(0 0 16px var(--primary-glow));
        }
        .login-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main);
        }
        .login-subtitle {
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 700;
          margin-top: 6px;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-icon {
          position: absolute;
          left: 18px;
          color: var(--text-muted);
          font-size: 20px;
          pointer-events: none;
        }
        .input-with-icon .form-input {
          padding-left: 50px;
          padding-right: 48px;
        }
        .password-toggle-btn {
          position: absolute;
          right: 18px;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: color var(--transition-fast);
        }
        .password-toggle-btn:hover {
          color: var(--primary);
        }

        .login-options-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 30px;
        }
        .checkbox-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .checkbox-wrap input {
          width: 16px;
          height: 16px;
          accent-color: var(--primary);
        }

        .login-submit-btn {
          width: 100%;
          padding: 14px 28px;
        }

        .login-error-alert {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(239, 68, 68, 0.08);
          border: 1.5px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          padding: 14px 20px;
          border-radius: var(--radius-md);
          margin-bottom: 24px;
          font-size: 13px;
          font-weight: 600;
        }
        .login-error-alert .material-icons {
          font-size: 20px;
          flex-shrink: 0;
        }
      `})]})}function Mo({message:e=`Loading Academy Assets...`}){return(0,W.jsxs)(`div`,{className:`loader-overlay`,children:[(0,W.jsxs)(`div`,{className:`loader-container`,children:[(0,W.jsx)(`div`,{className:`loader-ring`,children:(0,W.jsx)(`div`,{className:`loader-core`})}),(0,W.jsx)(`p`,{className:`loader-message`,children:e})]}),(0,W.jsx)(`style`,{children:`
        .loader-overlay {
          position: fixed;
          inset: 0;
          background: var(--bg-app);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .loader-container {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        .loader-ring {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary) 0%, transparent 60%, var(--primary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: spin 1.2s cubic-bezier(0.5, 0.1, 0.4, 0.9) infinite;
          padding: 3px;
        }
        .loader-core {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--bg-app);
        }
        .loader-message {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: var(--text-muted);
          animation: pulse-opacity 2s ease-in-out infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-opacity {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `})]})}function No({stats:e,switchTab:t,recentEnquiries:n,handleUpdateEnquiryStatus:r}){return(0,W.jsxs)(`div`,{className:`overview-container animate-fade`,children:[(0,W.jsxs)(`div`,{className:`stats-widgets-grid`,children:[(0,W.jsxs)(`div`,{className:`widget-card glass-card`,children:[(0,W.jsx)(`div`,{className:`widget-icon bg-blue`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`contact_support`})}),(0,W.jsxs)(`div`,{className:`widget-texts`,children:[(0,W.jsx)(`span`,{className:`widget-value`,children:e.enquiries}),(0,W.jsx)(`span`,{className:`widget-label`,children:`Parent Enquiries`})]})]}),(0,W.jsxs)(`div`,{className:`widget-card glass-card`,children:[(0,W.jsx)(`div`,{className:`widget-icon bg-emerald`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`campaign`})}),(0,W.jsxs)(`div`,{className:`widget-texts`,children:[(0,W.jsx)(`span`,{className:`widget-value`,children:e.announcements}),(0,W.jsx)(`span`,{className:`widget-label`,children:`Announcements`})]})]}),(0,W.jsxs)(`div`,{className:`widget-card glass-card`,children:[(0,W.jsx)(`div`,{className:`widget-icon bg-amber`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`people`})}),(0,W.jsxs)(`div`,{className:`widget-texts`,children:[(0,W.jsx)(`span`,{className:`widget-value`,children:e.teachers}),(0,W.jsx)(`span`,{className:`widget-label`,children:`Active Teachers`})]})]}),(0,W.jsxs)(`div`,{className:`widget-card glass-card`,children:[(0,W.jsx)(`div`,{className:`widget-icon bg-indigo`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`photo_library`})}),(0,W.jsxs)(`div`,{className:`widget-texts`,children:[(0,W.jsx)(`span`,{className:`widget-value`,children:e.gallery}),(0,W.jsx)(`span`,{className:`widget-label`,children:`Gallery Photos`})]})]})]}),(0,W.jsxs)(`div`,{className:`overview-action-grid`,children:[(0,W.jsxs)(`div`,{className:`actions-card admin-card`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Quick Actions`}),(0,W.jsxs)(`div`,{className:`actions-button-grid`,children:[(0,W.jsxs)(`button`,{onClick:()=>t(`announcements`),className:`action-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons text-emerald`,children:`add_circle`}),(0,W.jsx)(`span`,{className:`action-name`,children:`New Announcement`}),(0,W.jsx)(`span`,{className:`action-sub`,children:`Post notice board updates`})]}),(0,W.jsxs)(`button`,{onClick:()=>t(`gallery`),className:`action-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons text-blue`,children:`cloud_upload`}),(0,W.jsx)(`span`,{className:`action-name`,children:`Upload Photos`}),(0,W.jsx)(`span`,{className:`action-sub`,children:`Upload campus pictures`})]}),(0,W.jsxs)(`button`,{onClick:()=>t(`teachers`),className:`action-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons text-amber`,children:`person_add`}),(0,W.jsx)(`span`,{className:`action-name`,children:`Add Teacher`}),(0,W.jsx)(`span`,{className:`action-sub`,children:`Register senior faculty`})]}),(0,W.jsxs)(`button`,{onClick:()=>t(`settings`),className:`action-item glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons text-indigo`,children:`manage_accounts`}),(0,W.jsx)(`span`,{className:`action-name`,children:`School Config`}),(0,W.jsx)(`span`,{className:`action-sub`,children:`Change colors & logos`})]})]})]}),(0,W.jsxs)(`div`,{className:`recent-enquiries-card admin-card`,children:[(0,W.jsxs)(`div`,{className:`card-header-row`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Recent Parent Enquiries`}),(0,W.jsx)(`button`,{onClick:()=>t(`enquiries`),className:`card-link`,children:`View All`})]}),(0,W.jsx)(`div`,{className:`enquiries-mini-list`,children:n.length===0?(0,W.jsx)(`p`,{className:`no-data-msg`,children:`No enquiries received yet.`}):n.slice(0,3).map(e=>(0,W.jsxs)(`div`,{className:`enq-mini-item glass-card`,children:[(0,W.jsxs)(`div`,{className:`enq-mini-header`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`span`,{className:`student-tag`,children:e.studentName}),(0,W.jsxs)(`span`,{className:`parent-tag`,children:[`(`,e.parentName,`)`]})]}),(0,W.jsx)(`span`,{className:`badge ${e.status===`New`?`badge-danger`:e.status===`Contacted`?`badge-warning`:`badge-success`}`,children:e.status})]}),(0,W.jsxs)(`p`,{className:`enq-mini-msg`,children:[`“`,e.message,`”`]}),(0,W.jsxs)(`div`,{className:`enq-mini-footer`,children:[(0,W.jsx)(`span`,{className:`enq-time text-xs text-muted`,children:new Date(e.createdAt).toLocaleDateString()}),e.status===`New`&&(0,W.jsx)(`button`,{onClick:()=>r(e._id,`Contacted`,`Auto-contacted via overview`),className:`btn-text-action`,children:`Mark Contacted`})]})]},e._id))})]})]}),(0,W.jsx)(`style`,{children:`
        .overview-container {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .stats-widgets-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .stats-widgets-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 580px) {
          .stats-widgets-grid {
            grid-template-columns: 1fr;
          }
        }
        .widget-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 24px;
        }
        .widget-icon {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .widget-icon .material-icons {
          font-size: 24px;
        }
        .bg-blue { background: #3b82f6; box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4); }
        .bg-emerald { background: #10b981; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4); }
        .bg-amber { background: #f59e0b; box-shadow: 0 4px 14px rgba(245, 158, 11, 0.4); }
        .bg-indigo { background: #6366f1; box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4); }
        
        .widget-texts {
          display: flex;
          flex-direction: column;
        }
        .widget-value {
          font-size: 32px;
          font-weight: 900;
          font-family: var(--font-display);
          color: var(--text-main);
          line-height: 1.1;
        }
        .widget-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-top: 4px;
          letter-spacing: 0.05em;
        }

        .overview-action-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 32px;
          align-items: start;
        }
        @media (max-width: 968px) {
          .overview-action-grid {
            grid-template-columns: 1fr;
          }
        }
        .card-title {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 24px;
          color: var(--text-main);
        }
        .actions-button-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 480px) {
          .actions-button-grid {
            grid-template-columns: 1fr;
          }
        }
        .action-item {
          padding: 20px;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .action-item .material-icons {
          font-size: 24px;
          margin-bottom: 4px;
        }
        .action-name {
          font-weight: 750;
          font-size: 14px;
          color: var(--text-main);
        }
        .action-sub {
          font-size: 11px;
          color: var(--text-muted);
          line-height: 1.3;
        }

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .card-link {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--primary);
        }
        .enquiries-mini-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .enq-mini-item {
          padding: 20px;
        }
        .enq-mini-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
        }
        .student-tag {
          font-weight: 750;
          font-size: 14px;
          color: var(--text-main);
        }
        .parent-tag {
          font-size: 12px;
          color: var(--text-muted);
          margin-left: 4px;
        }
        .enq-mini-msg {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.4;
          font-style: italic;
          margin-bottom: 12px;
        }
        .enq-mini-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .btn-text-action {
          background: transparent;
          color: var(--primary);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          cursor: pointer;
        }
        .no-data-msg {
          text-align: center;
          color: var(--text-muted);
          padding: 40px 20px;
          font-size: 14px;
        }
      `})]})}function Po({announcements:e,handleSaveAnnouncement:t,handleDeleteAnnouncement:n,handleTogglePin:r}){let[i,a]=(0,F.useState)(!1),[o,s]=(0,F.useState)(null),[c,l]=(0,F.useState)({title:``,desc:``,cat:`General`,link:``,linkText:`Read More`,priority:0,pinned:!1,date:``,time:``}),u=()=>{s(null),l({title:``,desc:``,cat:`General`,link:``,linkText:`Read More`,priority:0,pinned:!1,date:``,time:``}),a(!0)},d=e=>{s(e),l({title:e.title||``,desc:e.desc||``,cat:e.cat||`General`,link:e.link||``,linkText:e.linkText||`Read More`,priority:e.priority||0,pinned:e.pinned||!1,date:e.date||``,time:e.time||``}),a(!0)},f=e=>{let{name:t,value:n,type:r,checked:i}=e.target;l(e=>({...e,[t]:r===`checkbox`?i:n}))};return(0,W.jsxs)(`div`,{className:`tab-wrapper animate-fade`,children:[(0,W.jsxs)(`div`,{className:`tab-header-actions`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`tab-title`,children:`Announcements & Notices`}),(0,W.jsx)(`p`,{className:`tab-subtitle`,children:`Post notifications, examination schedules, or event alerts to the home notice board.`})]}),(0,W.jsxs)(`button`,{onClick:u,className:`btn btn-primary`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`add`}),` Add Announcement`]})]}),(0,W.jsx)(`div`,{className:`announcements-admin-list`,children:e.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`campaign`}),(0,W.jsx)(`p`,{children:`No announcements published yet. Click Add Announcement to publish one.`})]}):(0,W.jsx)(`div`,{className:`admin-table-card glass-card`,children:(0,W.jsx)(`div`,{className:`table-responsive`,children:(0,W.jsxs)(`table`,{className:`admin-table`,children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{children:`Category`}),(0,W.jsx)(`th`,{children:`Notice Details`}),(0,W.jsx)(`th`,{children:`Date & Time`}),(0,W.jsx)(`th`,{children:`Priority`}),(0,W.jsx)(`th`,{className:`text-center`,children:`Pin`}),(0,W.jsx)(`th`,{className:`text-right`,children:`Actions`})]})}),(0,W.jsx)(`tbody`,{children:e.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`badge-cat badge-cat-${e.cat?.toLowerCase()||`general`}`,children:e.cat||`General`})}),(0,W.jsxs)(`td`,{children:[(0,W.jsx)(`div`,{className:`ann-title-text`,children:e.title}),(0,W.jsx)(`div`,{className:`ann-desc-text truncate-width`,children:e.desc})]}),(0,W.jsx)(`td`,{children:(0,W.jsxs)(`span`,{className:`time-text`,children:[e.date||`Auto-generated`,` `,e.time]})}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`span`,{className:`priority-number`,children:e.priority||0})}),(0,W.jsx)(`td`,{className:`text-center`,children:(0,W.jsx)(`button`,{onClick:()=>r(e._id,e.pinned),className:`pin-btn ${e.pinned?`pinned`:``}`,title:e.pinned?`Unpin Notice`:`Pin Notice`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:e.pinned?`push_pin`:`push_pin_outlined`})})}),(0,W.jsx)(`td`,{className:`text-right`,children:(0,W.jsxs)(`div`,{className:`actions-btn-group`,children:[(0,W.jsx)(`button`,{onClick:()=>d(e),className:`action-btn btn-edit`,title:`Edit`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`edit`})}),(0,W.jsx)(`button`,{onClick:()=>n(e._id),className:`action-btn btn-delete`,title:`Delete`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`delete`})})]})})]},e._id))})]})})})}),i&&(0,W.jsx)(`div`,{className:`modal-overlay`,onClick:()=>a(!1),children:(0,W.jsxs)(`div`,{className:`modal-box glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`modal-header`,children:[(0,W.jsx)(`h3`,{className:`modal-title`,children:o?`Edit Notice`:`Add New Notice`}),(0,W.jsx)(`button`,{className:`modal-close-btn`,onClick:()=>a(!1),children:`×`})]}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),await t(o?._id,c)&&a(!1)},className:`modal-form`,children:[(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`cat`,children:`Category`}),(0,W.jsx)(`input`,{type:`text`,name:`cat`,id:`cat`,className:`form-input`,placeholder:`e.g. Admissions, Exam, Event`,value:c.cat,onChange:f,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`priority`,children:`Priority Order`}),(0,W.jsx)(`input`,{type:`number`,name:`priority`,id:`priority`,className:`form-input`,placeholder:`Higher priority displays first`,value:c.priority,onChange:f})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`title`,children:`Notice Title *`}),(0,W.jsx)(`input`,{type:`text`,name:`title`,id:`title`,className:`form-input`,placeholder:`Notice header heading`,value:c.title,onChange:f,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`desc`,children:`Notice Description *`}),(0,W.jsx)(`textarea`,{name:`desc`,id:`desc`,className:`form-input`,placeholder:`Details of the announcement...`,value:c.desc,onChange:f,required:!0})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`link`,children:`URL Redirect Link (Optional)`}),(0,W.jsx)(`input`,{type:`text`,name:`link`,id:`link`,className:`form-input`,placeholder:`e.g., /contact or external link`,value:c.link,onChange:f})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`linkText`,children:`Button Label`}),(0,W.jsx)(`input`,{type:`text`,name:`linkText`,id:`linkText`,className:`form-input`,placeholder:`e.g., Read More, Register`,value:c.linkText,onChange:f})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`date`,children:`Custom Date (Optional)`}),(0,W.jsx)(`input`,{type:`text`,name:`date`,id:`date`,className:`form-input`,placeholder:`e.g. July 2026`,value:c.date,onChange:f})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`time`,children:`Custom Time (Optional)`}),(0,W.jsx)(`input`,{type:`text`,name:`time`,id:`time`,className:`form-input`,placeholder:`e.g. 10:00 AM`,value:c.time,onChange:f})]})]}),(0,W.jsx)(`div`,{className:`form-group flex-row`,children:(0,W.jsxs)(`label`,{className:`checkbox-wrap`,children:[(0,W.jsx)(`input`,{type:`checkbox`,name:`pinned`,checked:c.pinned,onChange:f}),(0,W.jsx)(`span`,{className:`text-sm font-bold`,children:`Pin Notice to the Top`})]})}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full`,children:o?`Save Notice Changes`:`Publish Notice`})]})]})}),(0,W.jsx)(`style`,{children:`
        .tab-header-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .tab-title {
          font-size: 24px;
          font-weight: 800;
        }
        .tab-subtitle {
          font-size: 13px;
          color: var(--text-muted);
        }
        
        .admin-table-card {
          padding: 0;
          overflow: hidden;
        }
        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
        }
        .admin-table th {
          background: rgba(255, 255, 255, 0.02);
          padding: 16px 24px;
          border-bottom: 1.5px solid var(--border-light);
          font-size: 12px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .admin-table td {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-light);
          vertical-align: middle;
        }
        .badge-cat {
          display: inline-block;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .badge-cat-admissions { background: rgba(16, 185, 129, 0.15); color: #10b981; }
        .badge-cat-exam { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .badge-cat-event { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
        .badge-cat-general { background: rgba(148, 163, 184, 0.15); color: #94a3b8; }
        
        .ann-title-text {
          font-weight: 750;
          font-size: 14px;
          color: var(--text-main);
        }
        .ann-desc-text {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .truncate-width {
          max-width: 320px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .time-text {
          font-size: 13px;
          color: var(--text-secondary);
        }
        .priority-number {
          font-weight: 700;
          color: var(--text-main);
        }
        
        .pin-btn {
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
        }
        .pin-btn.pinned {
          color: #f59e0b;
        }
        
        .actions-btn-group {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }
        .action-btn {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .btn-edit {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }
        .btn-edit:hover {
          background: #3b82f6;
          color: white;
        }
        .btn-delete {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }
        .btn-delete:hover {
          background: #ef4444;
          color: white;
        }
        
        /* Modal form details */
        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .flex-row {
          flex-direction: row;
        }
      `})]})}function Fo({images:e,handleRenameImage:t,handleDeleteImage:n,refreshGallery:r}){let i=(0,F.useRef)(null),[a,o]=(0,F.useState)(!1),[s,c]=(0,F.useState)(null),[l,u]=(0,F.useState)(!1),[d,f]=(0,F.useState)(0),[p,m]=(0,F.useState)({caption:``,sub:``}),h=e=>{c(e),m({caption:e.caption||``,sub:e.sub||``}),o(!0)};return(0,W.jsxs)(`div`,{className:`tab-wrapper animate-fade`,children:[(0,W.jsxs)(`div`,{className:`tab-header-actions`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`tab-title`,children:`Campus Photo Gallery`}),(0,W.jsx)(`p`,{className:`tab-subtitle`,children:`Upload multiple images of campus events, classrooms, or sporting leagues.`})]}),(0,W.jsxs)(`div`,{className:`upload-btn-wrap`,children:[(0,W.jsx)(`input`,{type:`file`,ref:i,onChange:async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=new FormData;for(let e=0;e<t.length;e++)n.append(`images`,t[e]);n.append(`caption`,`Campus Snapshot`),n.append(`sub`,`Campus Life`);try{u(!0),f(0),(await P.post(`/api/gallery/upload`,n,{headers:{"Content-Type":`multipart/form-data`},withCredentials:!0,onUploadProgress:e=>{let t=Math.round(e.loaded*100/e.total);f(t)}})).data.success&&r()}catch(e){console.error(`File Upload Failure:`,e),alert(`Failed to upload one or more files. Check server logs.`)}finally{u(!1),f(0),i.current&&(i.current.value=``)}},accept:`image/*`,multiple:!0,className:`hidden-file-input`}),(0,W.jsxs)(`button`,{onClick:()=>{i.current.click()},className:`btn btn-primary`,disabled:l,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`cloud_upload`}),` Upload Photos`]})]})]}),l&&(0,W.jsxs)(`div`,{className:`upload-progress-box glass-card animate-fade`,children:[(0,W.jsxs)(`div`,{className:`progress-texts`,children:[(0,W.jsx)(`span`,{className:`progress-status`,children:`Uploading files to Cloudinary...`}),(0,W.jsxs)(`span`,{className:`progress-percent`,children:[d,`%`]})]}),(0,W.jsx)(`div`,{className:`progress-bar-track`,children:(0,W.jsx)(`div`,{className:`progress-bar-fill`,style:{width:`${d}%`}})})]}),e.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`photo_library`}),(0,W.jsx)(`p`,{children:`No gallery images uploaded yet. Select Upload Photos to begin.`})]}):(0,W.jsx)(`div`,{className:`gallery-dashboard-grid`,children:e.map(e=>(0,W.jsxs)(`div`,{className:`gallery-admin-card glass-card`,children:[(0,W.jsx)(`div`,{className:`gallery-thumb-wrap`,children:(0,W.jsx)(`img`,{src:e.url,alt:e.caption,onError:e=>{e.target.src=`https://placehold.co/400x250/1e293b/464d5a?text=Error`}})}),(0,W.jsxs)(`div`,{className:`gallery-card-content`,children:[(0,W.jsxs)(`div`,{className:`gallery-card-meta`,children:[(0,W.jsx)(`h4`,{className:`meta-caption`,title:e.caption,children:e.caption}),(0,W.jsx)(`span`,{className:`meta-sub`,title:e.sub,children:e.sub||`No Category`})]}),(0,W.jsxs)(`div`,{className:`gallery-card-actions`,children:[(0,W.jsxs)(`button`,{onClick:()=>h(e),className:`btn btn-secondary btn-xsmall`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm`,children:`edit`}),` Rename`]}),(0,W.jsx)(`button`,{onClick:()=>n(e._id),className:`btn-delete-asset`,title:`Delete Image`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`delete`})})]})]})]},e._id))}),a&&(0,W.jsx)(`div`,{className:`modal-overlay`,onClick:()=>o(!1),children:(0,W.jsxs)(`div`,{className:`modal-box glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`modal-header`,children:[(0,W.jsx)(`h3`,{className:`modal-title`,children:`Rename Image Details`}),(0,W.jsx)(`button`,{className:`modal-close-btn`,onClick:()=>o(!1),children:`×`})]}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),await t(s._id,p)&&o(!1)},className:`modal-form`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`caption`,children:`Caption Title`}),(0,W.jsx)(`input`,{type:`text`,name:`caption`,id:`caption`,className:`form-input`,placeholder:`e.g. Science Laboratory`,value:p.caption,onChange:e=>m(t=>({...t,caption:e.target.value})),required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`sub`,children:`Category / Sub-caption`}),(0,W.jsx)(`input`,{type:`text`,name:`sub`,id:`sub`,className:`form-input`,placeholder:`e.g. Science Lab, Sports, Campus`,value:p.sub,onChange:e=>m(t=>({...t,sub:e.target.value})),required:!0})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full`,children:`Save Details`})]})]})}),(0,W.jsx)(`style`,{children:`
        .hidden-file-input {
          display: none;
        }
        
        .upload-progress-box {
          padding: 24px;
          margin-bottom: 30px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .progress-texts {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 750;
        }
        .progress-status {
          color: var(--text-main);
        }
        .progress-percent {
          color: var(--primary);
        }
        .progress-bar-track {
          width: 100%;
          height: 6px;
          border-radius: var(--radius-full);
          background: var(--border-light);
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: var(--primary);
          border-radius: var(--radius-full);
          transition: width 0.2s ease;
        }
        
        .gallery-dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 24px;
        }
        .gallery-admin-card {
          overflow: hidden;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        .gallery-thumb-wrap {
          aspect-ratio: 16/10;
          width: 100%;
          overflow: hidden;
          background: #0f172a;
        }
        .gallery-thumb-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .gallery-card-content {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .gallery-card-meta {
          margin-bottom: 12px;
        }
        .meta-caption {
          font-size: 14px;
          font-weight: 800;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .meta-sub {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          display: block;
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .gallery-card-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .btn-xsmall {
          padding: 6px 14px;
          font-size: 11px;
          border-radius: var(--radius-sm);
        }
        .btn-delete-asset {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          width: 28px;
          height: 28px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .btn-delete-asset:hover {
          background: #ef4444;
          color: white;
        }
        .btn-delete-asset .material-icons {
          font-size: 16px;
        }
      `})]})}function Io({teachers:e,handleSaveTeacher:t,handleDeleteTeacher:n}){let r=(0,F.useRef)(null),[i,a]=(0,F.useState)(!1),[o,s]=(0,F.useState)(null),[c,l]=(0,F.useState)(null),[u,d]=(0,F.useState)(null),[f,p]=(0,F.useState)(!1),[m,h]=(0,F.useState)({name:``,designation:`Trained Graduate Teacher (TGT)`,subject:``,experience:``,qualification:``,description:``,displayOrder:0}),g=()=>{s(null),l(null),d(null),h({name:``,designation:`Trained Graduate Teacher (TGT)`,subject:``,experience:`5+ Years`,qualification:`B.Ed, Master's Degree`,description:``,displayOrder:0}),a(!0)},_=e=>{s(e),l(e.photoUrl||null),d(null),h({name:e.name||``,designation:e.designation||`Trained Graduate Teacher (TGT)`,subject:e.subject||``,experience:e.experience||``,qualification:e.qualification||``,description:e.description||``,displayOrder:e.displayOrder||0}),a(!0)},v=e=>{let{name:t,value:n}=e.target;h(e=>({...e,[t]:n}))};return(0,W.jsxs)(`div`,{className:`tab-wrapper animate-fade`,children:[(0,W.jsxs)(`div`,{className:`tab-header-actions`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`tab-title`,children:`Faculty Members (Teachers)`}),(0,W.jsx)(`p`,{className:`tab-subtitle`,children:`Manage school educators, designations, qualification credentials, and display priorities.`})]}),(0,W.jsxs)(`button`,{onClick:g,className:`btn btn-primary`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`person_add`}),` Add Teacher`]})]}),e.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`people`}),(0,W.jsx)(`p`,{children:`No teacher profiles registered yet. Select Add Teacher to create one.`})]}):(0,W.jsx)(`div`,{className:`teachers-dashboard-grid`,children:e.map(e=>(0,W.jsxs)(`div`,{className:`teacher-admin-card glass-card`,children:[(0,W.jsx)(`div`,{className:`teacher-admin-avatar-wrap`,children:(0,W.jsx)(`img`,{src:e.photoUrl||`https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200`,alt:e.name,onError:e=>{e.target.src=`https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200`}})}),(0,W.jsxs)(`div`,{className:`teacher-admin-body`,children:[(0,W.jsx)(`h3`,{className:`teacher-admin-name`,children:e.name}),(0,W.jsx)(`span`,{className:`teacher-admin-designation`,children:e.designation}),(0,W.jsx)(`span`,{className:`teacher-admin-subject text-xs font-bold text-primary block mt-1`,children:e.subject}),(0,W.jsxs)(`div`,{className:`teacher-admin-meta text-xs text-muted mt-3`,children:[(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Experience:`}),` `,e.experience]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Qualifications:`}),` `,e.qualification]}),(0,W.jsxs)(`p`,{children:[(0,W.jsx)(`strong`,{children:`Display Order:`}),` `,e.displayOrder]})]}),(0,W.jsxs)(`div`,{className:`teacher-admin-actions mt-4`,children:[(0,W.jsxs)(`button`,{onClick:()=>_(e),className:`btn btn-secondary btn-xsmall flex-1`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm`,children:`edit`}),` Edit`]}),(0,W.jsx)(`button`,{onClick:()=>n(e._id),className:`btn-delete-asset`,title:`Delete Profile`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`delete`})})]})]})]},e._id))}),i&&(0,W.jsx)(`div`,{className:`modal-overlay`,onClick:()=>a(!1),children:(0,W.jsxs)(`div`,{className:`modal-box glass-panel`,style:{maxWidth:`600px`},onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`modal-header`,children:[(0,W.jsx)(`h3`,{className:`modal-title`,children:o?`Edit Faculty Member`:`Register Faculty Member`}),(0,W.jsx)(`button`,{className:`modal-close-btn`,onClick:()=>a(!1),children:`×`})]}),(0,W.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),!m.name||!m.subject){alert(`Please fill in required fields.`);return}p(!0);let n=new FormData;Object.keys(m).forEach(e=>{n.append(e,m[e])}),u&&n.append(`photo`,u);let r=await t(o?._id,n);p(!1),r&&a(!1)},className:`modal-form`,children:[(0,W.jsxs)(`div`,{className:`form-photo-upload-row`,children:[(0,W.jsx)(`div`,{className:`photo-preview-box`,children:c?(0,W.jsx)(`img`,{src:c,alt:`Teacher Profile`,className:`photo-preview-img`}):(0,W.jsx)(`span`,{className:`material-icons placeholder-icon`,children:`account_circle`})}),(0,W.jsxs)(`div`,{className:`photo-upload-actions`,children:[(0,W.jsx)(`input`,{type:`file`,ref:r,onChange:e=>{let t=e.target.files[0];if(!t)return;d(t);let n=new FileReader;n.onloadend=()=>{l(n.result)},n.readAsDataURL(t)},accept:`image/*`,className:`hidden-file-input`}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>{r.current.click()},className:`btn btn-secondary btn-xsmall`,children:`Choose Profile Photo`}),(0,W.jsx)(`p`,{className:`text-xs text-muted mt-1`,children:`Accepts PNG, JPG, or WEBP. Max size 10MB.`})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`name`,children:`Teacher Full Name *`}),(0,W.jsx)(`input`,{type:`text`,name:`name`,id:`name`,className:`form-input`,placeholder:`e.g. Mrs. Sarah Jenkins`,value:m.name,onChange:v,required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`subject`,children:`Subject *`}),(0,W.jsx)(`input`,{type:`text`,name:`subject`,id:`subject`,className:`form-input`,placeholder:`e.g. Mathematics, Science`,value:m.subject,onChange:v,required:!0})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`designation`,children:`Designation`}),(0,W.jsx)(`input`,{type:`text`,name:`designation`,id:`designation`,className:`form-input`,placeholder:`e.g. Head of Department, TGT`,value:m.designation,onChange:v})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`displayOrder`,children:`Display Order (Sorting)`}),(0,W.jsx)(`input`,{type:`number`,name:`displayOrder`,id:`displayOrder`,className:`form-input`,placeholder:`e.g. 0, 1, 2`,value:m.displayOrder,onChange:v})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`experience`,children:`Years of Experience`}),(0,W.jsx)(`input`,{type:`text`,name:`experience`,id:`experience`,className:`form-input`,placeholder:`e.g. 8+ Years`,value:m.experience,onChange:v})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`qualification`,children:`Qualifications`}),(0,W.jsx)(`input`,{type:`text`,name:`qualification`,id:`qualification`,className:`form-input`,placeholder:`e.g. M.Sc, B.Ed`,value:m.qualification,onChange:v})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,htmlFor:`description`,children:`Profile Description (Optional)`}),(0,W.jsx)(`textarea`,{name:`description`,id:`description`,className:`form-input`,placeholder:`Brief biography or learning philosophies...`,value:m.description,onChange:v})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full`,disabled:f,children:f?`Saving Profile...`:o?`Save Profile Changes`:`Register Profile`})]})]})}),(0,W.jsx)(`style`,{children:`
        .teachers-dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 28px;
        }
        .teacher-admin-card {
          overflow: hidden;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        .teacher-admin-avatar-wrap {
          aspect-ratio: 1/1;
          width: 100%;
          overflow: hidden;
          background: #0f172a;
        }
        .teacher-admin-avatar-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .teacher-admin-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .teacher-admin-name {
          font-size: 16px;
          font-weight: 800;
          color: var(--text-main);
        }
        .teacher-admin-designation {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 700;
          text-transform: uppercase;
        }
        .teacher-admin-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        /* Modal Photo Layout */
        .form-photo-upload-row {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 8px;
        }
        .photo-preview-box {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
          background: var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--border-light);
        }
        .photo-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .placeholder-icon {
          font-size: 80px;
          color: var(--text-muted);
          opacity: 0.6;
        }
        .photo-upload-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
      `})]})}function Lo({enquiries:e,handleUpdateEnquiryStatus:t,handleDeleteEnquiry:n}){let[r,i]=(0,F.useState)(`All`),[a,o]=(0,F.useState)(`All`),[s,c]=(0,F.useState)(``),[l,u]=(0,F.useState)(!1),[d,f]=(0,F.useState)(null),[p,m]=(0,F.useState)(``),h=e.filter(e=>{let t=r===`All`||e.status===r,n=a===`All`||e.targetClass===a,i=s.toLowerCase(),o=!s||e.studentName.toLowerCase().includes(i)||e.parentName.toLowerCase().includes(i)||e.fatherName.toLowerCase().includes(i)||e.motherName&&e.motherName.toLowerCase().includes(i)||e.phone.includes(i)||e.whatsappNumber.includes(i)||e.email&&e.email.toLowerCase().includes(i)||e.city.toLowerCase().includes(i)||e.state.toLowerCase().includes(i);return t&&n&&o}),g=[`All`,...new Set(e.map(e=>e.targetClass).filter(Boolean))],_=e=>{f(e),m(e.notes||``),u(!0)};return(0,W.jsxs)(`div`,{className:`tab-wrapper animate-fade`,children:[(0,W.jsx)(`div`,{className:`tab-header-actions flex-col-header`,children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`tab-title`,children:`Admissions & Enquiries Hub`}),(0,W.jsx)(`p`,{className:`tab-subtitle`,children:`Manage queries submitted by parents. Filter status, search entries, add resolution follow-up logs, and export records.`})]})}),(0,W.jsxs)(`div`,{className:`toolbar-card glass-card`,children:[(0,W.jsxs)(`div`,{className:`toolbar-search-row`,children:[(0,W.jsxs)(`div`,{className:`form-group flex-1`,children:[(0,W.jsx)(`label`,{className:`form-label text-xs`,children:`Search records`}),(0,W.jsxs)(`div`,{className:`search-input-wrap`,children:[(0,W.jsx)(`span`,{className:`material-icons search-icon`,children:`search`}),(0,W.jsx)(`input`,{type:`text`,placeholder:`Search by student, parent, phone, email, city...`,className:`form-input search-input-pad`,value:s,onChange:e=>c(e.target.value)})]})]}),(0,W.jsxs)(`div`,{className:`form-group select-filter-group`,children:[(0,W.jsx)(`label`,{className:`form-label text-xs`,children:`Filter by Grade`}),(0,W.jsx)(`select`,{className:`form-input select-styled`,value:a,onChange:e=>o(e.target.value),children:g.map(e=>(0,W.jsx)(`option`,{value:e,children:e},e))})]})]}),(0,W.jsxs)(`div`,{className:`toolbar-actions-row`,children:[(0,W.jsx)(`div`,{className:`status-tabs-container`,children:[`All`,`New`,`Contacted`,`Admission Confirmed`,`Rejected`,`Closed`].map(e=>(0,W.jsx)(`button`,{className:`status-filter-btn ${r===e?`active`:``}`,onClick:()=>i(e),children:e},e))}),(0,W.jsxs)(`div`,{className:`export-btn-group`,children:[(0,W.jsxs)(`button`,{onClick:()=>{let e=[`Student Name`,`Parent Name`,`Father Name`,`Mother Name`,`Mobile Number`,`WhatsApp Number`,`Email Address`,`Class Applying For`,`City`,`State`,`Previous School`,`Message`,`Preferred Contact Time`,`IP Address`,`Status`,`Follow-up Notes`,`Submission Date`],t=h.map(e=>[e.studentName,e.parentName,e.fatherName,e.motherName||``,e.phone,e.whatsappNumber,e.email||``,e.targetClass,e.city,e.state,e.previousSchool||``,e.message.replace(/\n/g,` `),e.preferredContactTime||``,e.ipAddress||``,e.status,(e.notes||``).replace(/\n/g,` `),new Date(e.createdAt).toLocaleString(`en-IN`)]),n=`﻿`+[e.join(`,`),...t.map(e=>e.map(e=>`"${String(e).replace(/"/g,`""`)}"`).join(`,`))].join(`
`),r=new Blob([n],{type:`text/csv;charset=utf-8;`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.setAttribute(`href`,i),a.setAttribute(`download`,`Admissions_Enquiries_${new Date().toISOString().slice(0,10)}.csv`),document.body.appendChild(a),a.click(),document.body.removeChild(a)},className:`btn btn-secondary btn-xsmall flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`download`}),` Export CSV`]}),(0,W.jsxs)(`button`,{onClick:()=>{let e=`
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8"></head>
      <body>
      <table border="1">
        <tr style="background-color: #2563eb; color: white; font-weight: bold; font-family: sans-serif;">
          <th>Student Name</th>
          <th>Parent Name</th>
          <th>Father Name</th>
          <th>Mother Name</th>
          <th>Mobile Number</th>
          <th>WhatsApp Number</th>
          <th>Email Address</th>
          <th>Class Applying For</th>
          <th>City</th>
          <th>State</th>
          <th>Previous School</th>
          <th>Message</th>
          <th>Preferred Contact Time</th>
          <th>IP Address</th>
          <th>Status</th>
          <th>Follow-up Notes</th>
          <th>Submission Date</th>
        </tr>
    `;h.forEach(t=>{e+=`
        <tr style="font-family: sans-serif;">
          <td>${t.studentName}</td>
          <td>${t.parentName}</td>
          <td>${t.fatherName}</td>
          <td>${t.motherName||``}</td>
          <td>'${t.phone}</td>
          <td>'${t.whatsappNumber}</td>
          <td>${t.email||``}</td>
          <td>${t.targetClass}</td>
          <td>${t.city}</td>
          <td>${t.state}</td>
          <td>${t.previousSchool||``}</td>
          <td>${t.message}</td>
          <td>${t.preferredContactTime||``}</td>
          <td>${t.ipAddress||``}</td>
          <td>${t.status}</td>
          <td>${t.notes||``}</td>
          <td>${new Date(t.createdAt).toLocaleString(`en-IN`)}</td>
        </tr>
      `}),e+=`</body></html>`;let t=new Blob([e],{type:`application/vnd.ms-excel`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.setAttribute(`href`,n),r.setAttribute(`download`,`Admissions_Enquiries_${new Date().toISOString().slice(0,10)}.xlsx`),document.body.appendChild(r),r.click(),document.body.removeChild(r)},className:`btn btn-primary btn-xsmall flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`grid_on`}),` Export Excel (.xlsx)`]})]})]})]}),h.length===0?(0,W.jsxs)(`div`,{className:`empty-state glass-card mt-20`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`contact_support`}),(0,W.jsx)(`p`,{children:`No enquiries found matching search criteria.`})]}):(0,W.jsx)(`div`,{className:`enquiries-admin-list mt-20`,children:h.map(e=>(0,W.jsxs)(`div`,{className:`enquiry-admin-card glass-card ${e.status===`New`?`enq-new-border`:e.status===`Admission Confirmed`?`enq-confirmed-border`:e.status===`Rejected`?`enq-rejected-border`:``}`,children:[(0,W.jsxs)(`div`,{className:`enq-header-strip`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`div`,{className:`title-wrapper-row`,children:[(0,W.jsx)(`h3`,{className:`student-name-text`,children:e.studentName}),(0,W.jsx)(`span`,{className:`class-badge-pill`,children:e.targetClass})]}),(0,W.jsxs)(`p`,{className:`parent-sub-text`,children:[`Parent: `,(0,W.jsx)(`strong`,{children:e.parentName}),` (Father: `,(0,W.jsx)(`strong`,{children:e.fatherName}),e.motherName?`, Mother: ${e.motherName}`:``,`)`]})]}),(0,W.jsx)(`div`,{className:`status-dropdown-wrap`,children:(0,W.jsxs)(`select`,{className:`status-select-badge select-badge-${e.status.toLowerCase().replace(/ /g,`-`)}`,value:e.status,onChange:n=>t(e._id,n.target.value,e.notes),children:[(0,W.jsx)(`option`,{value:`New`,children:`New`}),(0,W.jsx)(`option`,{value:`Contacted`,children:`Contacted`}),(0,W.jsx)(`option`,{value:`Admission Confirmed`,children:`Admission Confirmed`}),(0,W.jsx)(`option`,{value:`Rejected`,children:`Rejected`}),(0,W.jsx)(`option`,{value:`Closed`,children:`Closed`})]})})]}),(0,W.jsxs)(`div`,{className:`enq-metadata-grid`,children:[(0,W.jsxs)(`div`,{className:`meta-info-item`,children:[(0,W.jsx)(`span`,{className:`material-icons meta-icon`,children:`location_on`}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`City:`}),` `,e.city,`, `,e.state]})]}),(0,W.jsxs)(`div`,{className:`meta-info-item`,children:[(0,W.jsx)(`span`,{className:`material-icons meta-icon`,children:`chat`}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`WhatsApp:`}),` `,e.whatsappNumber]})]}),(0,W.jsxs)(`div`,{className:`meta-info-item`,children:[(0,W.jsx)(`span`,{className:`material-icons meta-icon`,children:`history_edu`}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Prev School:`}),` `,e.previousSchool||`None`]})]}),(0,W.jsxs)(`div`,{className:`meta-info-item`,children:[(0,W.jsx)(`span`,{className:`material-icons meta-icon`,children:`schedule`}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(`strong`,{children:`Contact Time:`}),` `,e.preferredContactTime||`Anytime`]})]})]}),(0,W.jsxs)(`div`,{className:`enq-message-content`,children:[(0,W.jsx)(`span`,{className:`text-xs font-bold uppercase text-muted block mb-1`,children:`Parent Message:`}),(0,W.jsxs)(`p`,{className:`message-text`,children:[`“`,e.message,`”`]})]}),e.notes&&(0,W.jsxs)(`div`,{className:`enq-notes-content`,children:[(0,W.jsx)(`span`,{className:`text-xs font-bold uppercase text-primary block mb-1`,children:`Follow-up Notes:`}),(0,W.jsx)(`p`,{className:`notes-text`,children:e.notes})]}),(0,W.jsxs)(`div`,{className:`enq-footer-row`,children:[(0,W.jsxs)(`div`,{className:`enq-contact-info-row text-xs text-muted`,children:[(0,W.jsxs)(`span`,{className:`flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`phone`}),` `,e.phone]}),e.email&&(0,W.jsxs)(`span`,{className:`flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`email`}),` `,e.email]}),(0,W.jsxs)(`span`,{className:`flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`calendar_today`}),` Submitted: `,new Date(e.createdAt).toLocaleString()]}),e.ipAddress&&(0,W.jsxs)(`span`,{className:`flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`computer`}),` IP: `,e.ipAddress]})]}),(0,W.jsxs)(`div`,{className:`enq-action-buttons`,children:[(0,W.jsxs)(`button`,{onClick:()=>_(e),className:`btn btn-secondary btn-xsmall`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm`,children:`edit_note`}),` `,e.notes?`Edit Notes`:`Add Notes`]}),(0,W.jsx)(`button`,{onClick:()=>n(e._id),className:`btn-delete-asset`,title:`Delete enquiry record`,children:(0,W.jsx)(`span`,{className:`material-icons`,children:`delete`})})]})]})]},e._id))}),l&&(0,W.jsx)(`div`,{className:`modal-overlay`,onClick:()=>u(!1),children:(0,W.jsxs)(`div`,{className:`modal-box glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`modal-header`,children:[(0,W.jsx)(`h3`,{className:`modal-title`,children:`Follow-up Resolution Notes`}),(0,W.jsx)(`button`,{className:`modal-close-btn`,onClick:()=>u(!1),children:`×`})]}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),await t(d._id,d.status,p)&&u(!1)},className:`modal-form`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsxs)(`label`,{className:`form-label`,htmlFor:`notes`,children:[`Notes for `,d?.studentName,`'s Inquiry`]}),(0,W.jsx)(`textarea`,{name:`notes`,id:`notes`,className:`form-input`,placeholder:`Record what was discussed with the parents, scheduled interviews, resolutions, etc.`,value:p,onChange:e=>m(e.target.value),style:{minHeight:`150px`}})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full`,children:`Save Notes`})]})]})}),(0,W.jsx)(`style`,{children:`
        .toolbar-card {
          padding: 24px;
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .toolbar-search-row {
          display: flex;
          gap: 20px;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        
        .search-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 16px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .search-input-pad {
          padding-left: 48px !important;
        }
        .select-filter-group {
          min-width: 180px;
        }
        
        .toolbar-actions-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .export-btn-group {
          display: flex;
          gap: 12px;
        }
        
        .flex-1 {
          flex: 1;
        }
        .mt-20 {
          margin-top: 20px;
        }
        
        .enq-new-border { border-left-color: #f59e0b !important; }
        .enq-confirmed-border { border-left-color: #10b981 !important; }
        .enq-rejected-border { border-left-color: #ef4444 !important; }
        
        .title-wrapper-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .class-badge-pill {
          background: var(--primary-glow);
          color: var(--primary);
          font-size: 11px;
          font-weight: 800;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
        }
        
        .enq-metadata-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 16px;
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-light);
          padding: 12px 16px;
          border-radius: var(--radius-md);
        }
        @media (max-width: 968px) {
          .enq-metadata-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .enq-metadata-grid {
            grid-template-columns: 1fr;
          }
        }
        .meta-info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          color: var(--text-secondary);
        }
        .meta-icon {
          font-size: 16px;
          color: var(--primary);
        }
        
        /* Status Badge Styling colors */
        .select-badge-admission-confirmed {
          background-color: rgba(16, 185, 129, 0.15) !important;
          color: #10b981 !important;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2310b981' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") !important;
        }
        .select-badge-rejected {
          background-color: rgba(239, 68, 68, 0.15) !important;
          color: #ef4444 !important;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ef4444' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") !important;
        }
      `})]})}function Ro(){let{settings:e,refreshSettings:t}=ho(),{admin:n,updateCredentials:r}=vo(),i=(0,F.useRef)(null),a=(0,F.useRef)(null),[o,s]=(0,F.useState)({schoolName:``,shortName:``,address:``,phone:``,email:``,emergencyNumber:``,mapsUrl:``,workingHours:``,themePrimaryColor:`#0f172a`,themeSecondaryColor:`#2563eb`,admissionsOpen:!0}),[c,l]=(0,F.useState)({aboutUs:``,history:``,vision:``,mission:``}),[u,d]=(0,F.useState)({principalName:``,principalMessage:``}),[f,p]=(0,F.useState)({facebookUrl:``,instagramUrl:``,twitterUrl:``,youtubeUrl:``}),[m,h]=(0,F.useState)(``),[g,_]=(0,F.useState)(``),[v,y]=(0,F.useState)(``),[b,x]=(0,F.useState)(!1),[S,C]=(0,F.useState)(!1),[w,ee]=(0,F.useState)(!1),[te,T]=(0,F.useState)(!1),[E,ne]=(0,F.useState)(!1),[re,D]=(0,F.useState)(!1),[ie,ae]=(0,F.useState)(!1);return(0,F.useEffect)(()=>{e&&(s({schoolName:e.schoolName||``,shortName:e.shortName||``,address:e.address||``,phone:e.phone||``,email:e.email||``,emergencyNumber:e.emergencyNumber||``,mapsUrl:e.mapsUrl||``,workingHours:e.workingHours||``,themePrimaryColor:e.themePrimaryColor||`#0f172a`,themeSecondaryColor:e.themeSecondaryColor||`#2563eb`,admissionsOpen:e.admissionsOpen===void 0||e.admissionsOpen}),l({aboutUs:e.aboutUs||``,history:e.history||``,vision:e.vision||``,mission:e.mission||``}),d({principalName:e.principalName||``,principalMessage:e.principalMessage||``}),p({facebookUrl:e.facebookUrl||``,instagramUrl:e.instagramUrl||``,twitterUrl:e.twitterUrl||``,youtubeUrl:e.youtubeUrl||``}))},[e]),(0,F.useEffect)(()=>{n&&h(n.username||``)},[n]),(0,W.jsxs)(`div`,{className:`tab-wrapper animate-fade`,children:[(0,W.jsx)(`div`,{className:`tab-header-actions`,children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`tab-title`,children:`CMS System Configurations`}),(0,W.jsx)(`p`,{className:`tab-subtitle`,children:`Configure school names, address contact coordinates, primary color themes, and media logos.`})]})}),(0,W.jsxs)(`div`,{className:`settings-tab-layout`,children:[(0,W.jsxs)(`div`,{className:`settings-left-col`,children:[(0,W.jsxs)(`div`,{className:`settings-photo-card admin-card`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`School Brand Logo`}),(0,W.jsx)(`div`,{className:`logo-preview-box-large`,children:e?.logoUrl?(0,W.jsx)(`img`,{src:e.logoUrl,alt:`Logo Preview`}):(0,W.jsx)(`span`,{className:`material-icons placeholder-icon-large`,children:`school`})}),(0,W.jsx)(`input`,{type:`file`,ref:i,onChange:async e=>{let n=e.target.files[0];if(!n)return;let r=new FormData;r.append(`logo`,n);try{D(!0),(await P.post(`/api/settings/logo`,r,{headers:{"Content-Type":`multipart/form-data`},withCredentials:!0})).data.success&&(t(),alert(`School logo updated.`))}catch{alert(`Logo upload failed.`)}finally{D(!1),i.current&&(i.current.value=``)}},accept:`image/*`,className:`hidden-file-input`}),(0,W.jsx)(`button`,{onClick:()=>i.current.click(),className:`btn btn-secondary w-full`,disabled:re,children:re?`Uploading Logo...`:`Upload New Logo`})]}),(0,W.jsxs)(`div`,{className:`settings-photo-card admin-card mt-24`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Principal Photo`}),(0,W.jsx)(`div`,{className:`principal-preview-box-large`,children:e?.principalPhotoUrl?(0,W.jsx)(`img`,{src:e.principalPhotoUrl,alt:`Principal Preview`}):(0,W.jsx)(`span`,{className:`material-icons placeholder-icon-large`,children:`account_box`})}),(0,W.jsx)(`input`,{type:`file`,ref:a,onChange:async e=>{let n=e.target.files[0];if(!n)return;let r=new FormData;r.append(`principalPhoto`,n);try{ae(!0),(await P.post(`/api/settings/principal-photo`,r,{headers:{"Content-Type":`multipart/form-data`},withCredentials:!0})).data.success&&(t(),alert(`Principal photo updated.`))}catch{alert(`Principal photo upload failed.`)}finally{ae(!1),a.current&&(a.current.value=``)}},accept:`image/*`,className:`hidden-file-input`}),(0,W.jsx)(`button`,{onClick:()=>a.current.click(),className:`btn btn-secondary w-full`,disabled:ie,children:ie?`Uploading Photo...`:`Upload Photo`})]})]}),(0,W.jsxs)(`div`,{className:`settings-right-col`,children:[(0,W.jsxs)(`div`,{className:`admin-card`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`General Particulars`}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault();try{x(!0),(await P.put(`/api/settings`,o,{withCredentials:!0})).data.success&&(alert(`General settings saved successfully.`),t())}catch{alert(`Failed to save settings.`)}finally{x(!1)}},className:`settings-form-block`,children:[(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`School Name`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.schoolName,onChange:e=>s(t=>({...t,schoolName:e.target.value})),required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Short Name (Shorthand)`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.shortName,onChange:e=>s(t=>({...t,shortName:e.target.value})),required:!0})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Physical Address`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.address,onChange:e=>s(t=>({...t,address:e.target.value})),required:!0})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Phone Line`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.phone,onChange:e=>s(t=>({...t,phone:e.target.value})),required:!0})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Office Email`}),(0,W.jsx)(`input`,{type:`email`,className:`form-input`,value:o.email,onChange:e=>s(t=>({...t,email:e.target.value})),required:!0})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Emergency Phone (Optional)`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.emergencyNumber,onChange:e=>s(t=>({...t,emergencyNumber:e.target.value}))})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Working Hours Description`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.workingHours,onChange:e=>s(t=>({...t,workingHours:e.target.value}))})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Google Maps Embed URL`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:o.mapsUrl,onChange:e=>s(t=>({...t,mapsUrl:e.target.value})),placeholder:`https://www.google.com/maps/embed?pb=...`})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Primary Color Theme`}),(0,W.jsxs)(`div`,{className:`color-picker-wrap`,children:[(0,W.jsx)(`input`,{type:`color`,className:`color-input`,value:o.themePrimaryColor,onChange:e=>s(t=>({...t,themePrimaryColor:e.target.value}))}),(0,W.jsx)(`input`,{type:`text`,className:`form-input color-text`,value:o.themePrimaryColor,onChange:e=>s(t=>({...t,themePrimaryColor:e.target.value}))})]})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Secondary Color Theme`}),(0,W.jsxs)(`div`,{className:`color-picker-wrap`,children:[(0,W.jsx)(`input`,{type:`color`,className:`color-input`,value:o.themeSecondaryColor,onChange:e=>s(t=>({...t,themeSecondaryColor:e.target.value}))}),(0,W.jsx)(`input`,{type:`text`,className:`form-input color-text`,value:o.themeSecondaryColor,onChange:e=>s(t=>({...t,themeSecondaryColor:e.target.value}))})]})]})]}),(0,W.jsx)(`div`,{className:`form-group flex-row`,children:(0,W.jsxs)(`label`,{className:`checkbox-wrap`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:o.admissionsOpen,onChange:e=>s(t=>({...t,admissionsOpen:e.target.checked}))}),(0,W.jsx)(`span`,{className:`text-sm font-bold`,children:`Open Online Admissions banner`})]})}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:b,children:b?`Saving Particulars...`:`Save General Info`})]})]}),(0,W.jsxs)(`div`,{className:`admin-card mt-24`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Academic Descriptions`}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault();try{C(!0),(await P.put(`/api/settings`,c,{withCredentials:!0})).data.success&&(alert(`Academic descriptions saved.`),t())}catch{alert(`Failed to save about details.`)}finally{C(!1)}},className:`settings-form-block`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`About the School`}),(0,W.jsx)(`textarea`,{className:`form-input`,value:c.aboutUs,onChange:e=>l(t=>({...t,aboutUs:e.target.value})),rows:`4`})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`School History / Milestones`}),(0,W.jsx)(`textarea`,{className:`form-input`,value:c.history,onChange:e=>l(t=>({...t,history:e.target.value})),rows:`4`})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Our Vision`}),(0,W.jsx)(`textarea`,{className:`form-input`,value:c.vision,onChange:e=>l(t=>({...t,vision:e.target.value})),rows:`3`})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Our Mission`}),(0,W.jsx)(`textarea`,{className:`form-input`,value:c.mission,onChange:e=>l(t=>({...t,mission:e.target.value})),rows:`3`})]})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:S,children:S?`Saving Details...`:`Save Details`})]})]}),(0,W.jsxs)(`div`,{className:`admin-card mt-24`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Principal Message Panel`}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault();try{ee(!0),(await P.put(`/api/settings`,u,{withCredentials:!0})).data.success&&(alert(`Leadership message saved.`),t())}catch{alert(`Failed to save principal message.`)}finally{ee(!1)}},className:`settings-form-block`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Principal Full Name`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:u.principalName,onChange:e=>d(t=>({...t,principalName:e.target.value}))})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Principal Welcome Address`}),(0,W.jsx)(`textarea`,{className:`form-input`,value:u.principalMessage,onChange:e=>d(t=>({...t,principalMessage:e.target.value})),rows:`5`})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:w,children:w?`Saving Message...`:`Save Message`})]})]}),(0,W.jsxs)(`div`,{className:`admin-card mt-24`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Social Media Links`}),(0,W.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault();try{T(!0),(await P.put(`/api/settings`,f,{withCredentials:!0})).data.success&&(alert(`Social links updated.`),t())}catch{alert(`Failed to save social links.`)}finally{T(!1)}},className:`settings-form-block`,children:[(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Facebook Profile URL`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:f.facebookUrl,onChange:e=>p(t=>({...t,facebookUrl:e.target.value}))})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Instagram Handle URL`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:f.instagramUrl,onChange:e=>p(t=>({...t,instagramUrl:e.target.value}))})]})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Twitter / X URL`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:f.twitterUrl,onChange:e=>p(t=>({...t,twitterUrl:e.target.value}))})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`YouTube Channel URL`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:f.youtubeUrl,onChange:e=>p(t=>({...t,youtubeUrl:e.target.value}))})]})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:te,children:te?`Saving Socials...`:`Save Social Links`})]})]}),(0,W.jsxs)(`div`,{className:`admin-card mt-24`,children:[(0,W.jsx)(`h3`,{className:`card-title`,children:`Modify Security Credentials`}),(0,W.jsx)(`p`,{className:`text-xs text-muted mb-20`,children:`Change the main administrator login name and account password.`}),(0,W.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),!m){alert(`Username is required.`);return}if(g&&g!==v){alert(`Passwords do not match.`);return}try{ne(!0);let e=await r(m,g);e.success?(alert(`Admin credentials updated successfully!`),_(``),y(``)):alert(e.message)}catch{alert(`Could not update admin login.`)}finally{ne(!1)}},className:`settings-form-block`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Admin ID (Username)`}),(0,W.jsx)(`input`,{type:`text`,className:`form-input`,value:m,onChange:e=>h(e.target.value),required:!0})]}),(0,W.jsxs)(`div`,{className:`grid-2`,children:[(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`New Password (Optional)`}),(0,W.jsx)(`input`,{type:`password`,className:`form-input`,placeholder:`Leave blank to keep current`,value:g,onChange:e=>_(e.target.value),autoComplete:`new-password`})]}),(0,W.jsxs)(`div`,{className:`form-group`,children:[(0,W.jsx)(`label`,{className:`form-label`,children:`Confirm New Password`}),(0,W.jsx)(`input`,{type:`password`,className:`form-input`,placeholder:`Re-enter new password`,value:v,onChange:e=>y(e.target.value),autoComplete:`new-password`})]})]}),(0,W.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:E,children:E?`Saving Login Details...`:`Change Credentials`})]})]})]})]}),(0,W.jsx)(`style`,{children:`
        .settings-tab-layout {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 32px;
          align-items: start;
        }
        @media (max-width: 968px) {
          .settings-tab-layout {
            grid-template-columns: 1fr;
          }
        }
        
        .settings-photo-card {
          text-align: center;
        }
        
        .logo-preview-box-large,
        .principal-preview-box-large {
          width: 140px;
          height: 140px;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--bg-app);
          border: 2px dashed var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .principal-preview-box-large {
          width: 130px;
          height: 170px;
        }
        
        .logo-preview-box-large img,
        .principal-preview-box-large img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .principal-preview-box-large img {
          object-fit: cover;
        }
        .placeholder-icon-large {
          font-size: 54px;
          color: var(--text-muted);
          opacity: 0.4;
        }
        
        .settings-form-block {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .color-picker-wrap {
          display: flex;
          gap: 12px;
        }
        .color-input {
          width: 50px;
          height: 48px;
          border-radius: var(--radius-md);
          border: 1.5px solid var(--border-light);
          cursor: pointer;
        }
        .color-text {
          flex: 1;
        }
        .mt-24 {
          margin-top: 24px;
        }
        .mb-20 {
          margin-bottom: 20px;
        }
      `})]})}function zo(){let{admin:e,loading:t,logout:n}=vo(),{settings:r}=ho(),i=Fi(),[a,o]=(0,F.useState)(`dashboard`),[s,c]=(0,F.useState)(!0),[l,u]=(0,F.useState)([]),[d,f]=(0,F.useState)([]),[p,m]=(0,F.useState)([]),[h,g]=(0,F.useState)([]),[_,v]=(0,F.useState)({enquiries:0,announcements:0,teachers:0,gallery:0});(0,F.useEffect)(()=>{!t&&!e&&i(`/admin/login`)},[e,t,i]);let y=(0,F.useCallback)(async()=>{if(e)try{c(!0);let[e,t,n,r]=await Promise.all([P.get(`/api/announcements`),P.get(`/api/teachers`),P.get(`/api/gallery`),P.get(`/api/enquiries`,{withCredentials:!0})]);e.data.success&&u(e.data.data),t.data.success&&f(t.data.data),n.data.success&&m(n.data.data),r.data.success&&g(r.data.data),v({announcements:e.data.success?e.data.count:0,teachers:t.data.success?t.data.count:0,gallery:n.data.success?n.data.count:0,enquiries:r.data.success?r.data.count:0})}catch(e){console.error(`Failed to load dashboard data:`,e)}finally{c(!1)}},[e]);(0,F.useEffect)(()=>{y()},[y]);let b=async()=>{if(!window.confirm(`Are you sure you want to exit the administration console?`))return;let e=await n();e.success?i(`/admin/login`):alert(e.message)},x=async(e,t)=>{try{let n;return n=e?await P.put(`/api/announcements/${e}`,t,{withCredentials:!0}):await P.post(`/api/announcements`,t,{withCredentials:!0}),n.data.success?(y(),!0):!1}catch(e){return alert(e.response?.data?.message||`Failed to save announcement`),!1}},S=async e=>{if(window.confirm(`Wipe out this notice permanently?`))try{(await P.delete(`/api/announcements/${e}`,{withCredentials:!0})).data.success&&y()}catch{alert(`Delete failed.`)}},C=async(e,t)=>{try{(await P.put(`/api/announcements/${e}`,{pinned:!t},{withCredentials:!0})).data.success&&y()}catch{alert(`Failed to pin.`)}},w=async(e,t)=>{try{return(await P.put(`/api/gallery/${e}`,t,{withCredentials:!0})).data.success?(y(),!0):!1}catch{return alert(`Rename failed.`),!1}},ee=async e=>{if(window.confirm(`Delete photo permanently from Cloudinary?`))try{(await P.delete(`/api/gallery/${e}`,{withCredentials:!0})).data.success&&y()}catch{alert(`Failed to delete photo.`)}},te=async(e,t)=>{try{let n;return n=e?await P.put(`/api/teachers/${e}`,t,{headers:{"Content-Type":`multipart/form-data`},withCredentials:!0}):await P.post(`/api/teachers`,t,{headers:{"Content-Type":`multipart/form-data`},withCredentials:!0}),n.data.success?(y(),!0):!1}catch{return alert(`Failed to save profile.`),!1}},T=async e=>{if(window.confirm(`Remove this teacher profile from directory?`))try{(await P.delete(`/api/teachers/${e}`,{withCredentials:!0})).data.success&&y()}catch{alert(`Failed to delete teacher.`)}},E=async(e,t,n)=>{try{return(await P.put(`/api/enquiries/${e}`,{status:t,notes:n},{withCredentials:!0})).data.success?(y(),!0):!1}catch{return alert(`Failed to update enquiry.`),!1}};return t||!e?(0,W.jsx)(Mo,{message:`Authenticating Workspace Security...`}):(r?.schoolName,(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(wo,{title:`Administration Workspace Console`,description:`Administrative control panel for CMS.`}),(0,W.jsxs)(`div`,{className:`admin-container`,children:[(0,W.jsxs)(`aside`,{className:`admin-sidebar`,children:[(0,W.jsxs)(`div`,{className:`sidebar-brand-block`,children:[(0,W.jsx)(`span`,{className:`material-icons brand-icon`,children:`admin_panel_settings`}),(0,W.jsxs)(`div`,{className:`brand-texts`,children:[(0,W.jsx)(`span`,{className:`brand-title`,children:`CMS Console`}),(0,W.jsx)(`span`,{className:`brand-subtitle`,children:r?.shortName||`Pinecrest`})]})]}),(0,W.jsxs)(`nav`,{className:`sidebar-nav`,children:[(0,W.jsxs)(`button`,{onClick:()=>o(`dashboard`),className:`admin-nav-item ${a===`dashboard`?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`dashboard`}),` Overview`]}),(0,W.jsxs)(`button`,{onClick:()=>o(`announcements`),className:`admin-nav-item ${a===`announcements`?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`campaign`}),` Announcements`]}),(0,W.jsxs)(`button`,{onClick:()=>o(`gallery`),className:`admin-nav-item ${a===`gallery`?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`photo_library`}),` Photo Gallery`]}),(0,W.jsxs)(`button`,{onClick:()=>o(`teachers`),className:`admin-nav-item ${a===`teachers`?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`people`}),` Teachers Directory`]}),(0,W.jsxs)(`button`,{onClick:()=>o(`enquiries`),className:`admin-nav-item ${a===`enquiries`?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`contact_support`}),` Parent Enquiries`]}),(0,W.jsxs)(`button`,{onClick:()=>o(`settings`),className:`admin-nav-item ${a===`settings`?`active`:``}`,children:[(0,W.jsx)(`span`,{className:`material-icons`,children:`settings`}),` School Config`]})]}),(0,W.jsxs)(`div`,{className:`sidebar-footer`,children:[(0,W.jsxs)(`a`,{href:`/`,target:`_blank`,rel:`noopener noreferrer`,className:`btn btn-secondary btn-xsmall w-full mb-10 flex-center`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm mr-1`,children:`open_in_new`}),` Visit Home Page`]}),(0,W.jsxs)(`button`,{onClick:b,className:`btn-logout w-full`,children:[(0,W.jsx)(`span`,{className:`material-icons text-sm`,children:`logout`}),` Exit Dashboard`]})]})]}),(0,W.jsxs)(`main`,{className:`admin-content`,children:[(0,W.jsxs)(`header`,{className:`admin-header-strip`,children:[(0,W.jsxs)(`div`,{className:`user-greeting`,children:[(0,W.jsx)(`span`,{className:`text-muted`,children:`Logged in as:`}),(0,W.jsx)(`strong`,{className:`text-main ml-4`,children:e?.username})]}),(0,W.jsx)(`div`,{className:`nav-actions`,children:(0,W.jsx)(`span`,{className:`badge badge-success`,children:`Online`})})]}),(0,W.jsx)(`div`,{className:`admin-main-section`,children:s?(0,W.jsxs)(`div`,{className:`loader-block`,children:[(0,W.jsx)(`div`,{className:`loader-spinner`}),(0,W.jsx)(`p`,{className:`mt-16 text-muted`,children:`Retrieving Database Parameters...`})]}):(0,W.jsxs)(W.Fragment,{children:[a===`dashboard`&&(0,W.jsx)(No,{stats:_,switchTab:o,recentEnquiries:h,handleUpdateEnquiryStatus:E}),a===`announcements`&&(0,W.jsx)(Po,{announcements:l,handleSaveAnnouncement:x,handleDeleteAnnouncement:S,handleTogglePin:C}),a===`gallery`&&(0,W.jsx)(Fo,{images:p,handleRenameImage:w,handleDeleteImage:ee,refreshGallery:y}),a===`teachers`&&(0,W.jsx)(Io,{teachers:d,handleSaveTeacher:te,handleDeleteTeacher:T}),a===`enquiries`&&(0,W.jsx)(Lo,{enquiries:h,handleUpdateEnquiryStatus:E,handleDeleteEnquiry:async e=>{if(window.confirm(`Delete enquiry history entry?`))try{(await P.delete(`/api/enquiries/${e}`,{withCredentials:!0})).data.success&&y()}catch{alert(`Delete failed.`)}}}),a===`settings`&&(0,W.jsx)(Ro,{})]})})]})]}),(0,W.jsx)(`style`,{children:`
        .sidebar-brand-block {
          padding: 24px 20px;
          border-bottom: 1px solid #1e293b;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand-icon {
          font-size: 32px;
          color: var(--primary);
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 16px;
          color: white;
          line-height: 1.1;
        }
        .brand-subtitle {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #64748b;
          margin-top: 2px;
        }
        
        .sidebar-nav {
          flex: 1;
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid #1e293b;
        }
        
        .btn-logout {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171;
          padding: 10px 18px;
          border-radius: var(--radius-full);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          cursor: pointer;
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }
        .btn-logout:hover {
          background: #ef4444;
          color: white;
          border-color: #ef4444;
        }
        
        .admin-header-strip {
          background: var(--bg-surface-glass);
          border-bottom: 1px solid var(--border-glass);
          margin: -40px -40px 32px;
          padding: 16px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        @media (max-width: 968px) {
          .admin-header-strip {
            margin: -24px -24px 24px;
            padding: 16px 24px;
          }
        }
        .ml-4 {
          margin-left: 6px;
        }
        
        .loader-block {
          padding: 80px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .mt-16 {
          margin-top: 16px;
        }
      `})]}))}function Bo(){let e=L().pathname.startsWith(`/admin`);return(0,W.jsxs)(`div`,{className:`app-main-flow`,children:[!e&&(0,W.jsx)(yo,{}),(0,W.jsx)(`main`,{className:`main-content-area`,children:(0,W.jsxs)(ca,{children:[(0,W.jsx)(oa,{path:`/`,element:(0,W.jsx)(Do,{})}),(0,W.jsx)(oa,{path:`/about`,element:(0,W.jsx)(Oo,{})}),(0,W.jsx)(oa,{path:`/gallery`,element:(0,W.jsx)(Ao,{})}),(0,W.jsx)(oa,{path:`/contact`,element:(0,W.jsx)(ko,{})}),(0,W.jsx)(oa,{path:`/admin/login`,element:(0,W.jsx)(jo,{})}),(0,W.jsx)(oa,{path:`/admin`,element:(0,W.jsx)(zo,{})}),(0,W.jsx)(oa,{path:`*`,element:(0,W.jsx)(Do,{})})]})}),!e&&(0,W.jsx)(bo,{}),!e&&(0,W.jsx)(Co,{}),(0,W.jsx)(`style`,{children:`
        .app-main-flow {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-content-area {
          flex-grow: 1;
        }
      `})]})}function Vo(){return(0,W.jsx)(mo,{children:(0,W.jsx)(_o,{children:(0,W.jsx)(Ya,{children:(0,W.jsx)(Bo,{})})})})}P.defaults.baseURL=window.location.hostname===`localhost`||window.location.hostname===`127.0.0.1`?``:`https://school-cms-backend-ovy8.onrender.com`,P.defaults.withCredentials=!0,(0,lr.createRoot)(document.getElementById(`root`)).render((0,W.jsx)(F.StrictMode,{children:(0,W.jsx)(Vo,{})}));