"use strict";var g=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var b=g(function(I,x){
var p=require('@stdlib/math-base-special-abs/dist'),w=require('@stdlib/math-base-special-sqrt/dist'),y=require('@stdlib/math-base-special-abs2/dist'),f=require('@stdlib/math-base-special-copysign/dist');function C(a,r,e,c,R,h,j,k){var s,l,q,o,v,t,i,u,d,n;v=a[r],t=e[c],q=p(v),o=p(t),q>o?l=f(1,v):l=f(1,t),s=q+o,s===0?(u=1,d=0,i=0,n=0):(i=s*w(y(v/s)+y(t/s)),i*=l,u=v/i,d=t/i,n=1,q>o?n=d:u!==0&&(n=1/u)),a[r]=i,e[c]=n,R[h]=u,j[k]=d}x.exports=C
});var z=g(function(J,m){
var D=b();function E(a,r,e,c){return D(a,0,r,0,e,0,c,0)}m.exports=E
});var F=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),O=z(),G=b();F(O,"ndarray",G);module.exports=O;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
