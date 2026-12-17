"use strict";var p=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(a){throw (r=0, a)}};};var b=p(function(I,y){
var d=require('@stdlib/math-base-special-abs/dist'),w=require('@stdlib/math-base-special-sqrt/dist'),f=require('@stdlib/math-base-special-abs2/dist'),x=require('@stdlib/math-base-special-copysign/dist');function C(e,r,a,c,R,h,j,k){var s,l,q,g,v,t,i,u,o,n;v=e[r],t=a[c],q=d(v),g=d(t),q>g?l=x(1,v):l=x(1,t),s=q+g,s===0?(u=1,o=0,i=0,n=0):(i=s*w(f(v/s)+f(t/s)),i*=l,u=v/i,o=t/i,n=1,q>g?n=o:u!==0&&(n=1/u)),e[r]=i,a[c]=n,R[h]=u,j[k]=o}y.exports=C
});var z=p(function(J,m){
var D=b();function E(e,r,a,c){return D(e,0,r,0,a,0,c,0)}m.exports=E
});var F=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),O=z(),G=b();F(O,"assign",G);module.exports=O;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
