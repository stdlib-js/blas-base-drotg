<!--

@license Apache-2.0

Copyright (c) 2023 The Stdlib Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

-->


<details>
  <summary>
    About stdlib...
  </summary>
  <p>We believe in a future in which the web is a preferred environment for numerical computation. To help realize this future, we've built stdlib. stdlib is a standard library, with an emphasis on numerical and scientific computation, written in JavaScript (and C) for execution in browsers and in Node.js.</p>
  <p>The library is fully decomposable, being architected in such a way that you can swap out and mix and match APIs and functionality to cater to your exact preferences and use cases.</p>
  <p>When you use stdlib, you can be absolutely certain that you are using the most thorough, rigorous, well-written, studied, documented, tested, measured, and high-quality code out there.</p>
  <p>To join us in bringing numerical computing to the web, get started by checking us out on <a href="https://github.com/stdlib-js/stdlib">GitHub</a>, and please consider <a href="https://opencollective.com/stdlib">financially supporting stdlib</a>. We greatly appreciate your continued support!</p>
</details>

# drotg

[![NPM version][npm-image]][npm-url] [![Build Status][test-image]][test-url] [![Coverage Status][coverage-image]][coverage-url] <!-- [![dependencies][dependencies-image]][dependencies-url] -->

> Construct a Givens plane rotation.

<section class="installation">

## Installation

```bash
npm install @stdlib/blas-base-drotg
```

Alternatively,

-   To load the package in a website via a `script` tag without installation and bundlers, use the [ES Module][es-module] available on the [`esm`][esm-url] branch (see [README][esm-readme]).
-   If you are using Deno, visit the [`deno`][deno-url] branch (see [README][deno-readme] for usage intructions).
-   For use in Observable, or in browser/node environments, use the [Universal Module Definition (UMD)][umd] build available on the [`umd`][umd-url] branch (see [README][umd-readme]).

The [branches.md][branches-url] file summarizes the available branches and displays a diagram illustrating their relationships.

To view installation and usage instructions specific to each branch build, be sure to explicitly navigate to the respective README files on each branch, as linked to above.

</section>

<section class="usage">

## Usage

```javascript
var drotg = require( '@stdlib/blas-base-drotg' );
```

#### drotg( A, B, C, S )

Constructs a Givens plane rotation.

```javascript
var Float64Array = require( '@stdlib/array-float64' );

var A = new Float64Array( [ 0.0 ] );
var B = new Float64Array( [ 2.0 ] );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

drotg( A, B, C, S );
// A => <Float64Array>[ 2.0 ]
// B => <Float64Array>[ 1.0 ]
// C => <Float64Array>[ 0.0 ]
// S => <Float64Array>[ 1.0 ]
```

The function has the following parameters:

-   **A**: [`Float64Array`][mdn-float64array] containing a single element which specifies the first rotational elimination parameter and is overwritten by `r`.
-   **B**: [`Float64Array`][mdn-float64array] containing a single element which specifies the second rotational elimination parameter and is overwritten by `z`.
-   **C**: [`Float64Array`][mdn-float64array] containing a single element which is overwritten by the cosine of the rotation.
-   **S**: [`Float64Array`][mdn-float64array] containing a single element which is overwritten by the sine of the rotation.

#### drotg.ndarray( A, offsetA, B, offsetB, C, offsetC, S, offsetS )

Constructs a Givens plane rotation using alternative indexing semantics.

```javascript
var Float64Array = require( '@stdlib/array-float64' );

var A = new Float64Array( [ 0.0 ] );
var B = new Float64Array( [ 2.0 ] );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

drotg.ndarray( A, 0, B, 0, C, 0, S, 0 );
// A => <Float64Array>[ 2.0 ]
// B => <Float64Array>[ 1.0 ]
// C => <Float64Array>[ 0.0 ]
// S => <Float64Array>[ 1.0 ]
```

The function has the following parameters:

-   **A**: [`Float64Array`][mdn-float64array] containing an element which specifies the first rotational elimination parameter and is overwritten by `r`.
-   **offsetA**: index of the element in `A`.
-   **B**: [`Float64Array`][mdn-float64array] containing an element which specifies the second rotational elimination parameter and is overwritten by `z`.
-   **offsetB**: index of the element in `B`.
-   **C**: [`Float64Array`][mdn-float64array] containing an element which is overwritten by the cosine of the rotation.
-   **offsetC**: index of the element in `C`.
-   **S**: [`Float64Array`][mdn-float64array] containing an element which is overwritten by the sine of the rotation.
-   **offsetS**: index of the element in `S`.

While [`typed array`][mdn-typed-array] views mandate a view offset based on the underlying buffer, the offset parameters support indexing semantics based on starting indices. For example,

```javascript
var Float64Array = require( '@stdlib/array-float64' );

var A = new Float64Array( [ 0.0, 0.0 ] );
var B = new Float64Array( [ 0.0, 2.0 ] );
var C = new Float64Array( 2 );
var S = new Float64Array( 2 );

drotg.ndarray( A, 1, B, 1, C, 1, S, 1 );
// A => <Float64Array>[ 0.0, 2.0 ]
// B => <Float64Array>[ 0.0, 1.0 ]
// C => <Float64Array>[ 0.0, 0.0 ]
// S => <Float64Array>[ 0.0, 1.0 ]
```

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   `drotg()` corresponds to the [BLAS][blas] level 1 function [`drotg`][blas-drotg].

</section>

<!-- /.notes -->

<section class="examples">

## Examples

```javascript
var discreteUniform = require( '@stdlib/random-base-discrete-uniform' );
var Float64Array = require( '@stdlib/array-float64' );
var drotg = require( '@stdlib/blas-base-drotg' );

var A = new Float64Array( 1 );
var B = new Float64Array( 1 );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

var i;
for ( i = 0; i < 100; i++ ) {
    A[ 0 ] = discreteUniform( -5, 5 );
    B[ 0 ] = discreteUniform( -5, 5 );
    drotg( A, B, C, S );
    console.log( 'r:', A[ 0 ], 'z:', B[ 0 ], 'c:', C[ 0 ], 's:', S[ 0 ] );
}
```

</section>

<!-- /.examples -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->


<section class="main-repo" >

* * *

## Notice

This package is part of [stdlib][stdlib], a standard library for JavaScript and Node.js, with an emphasis on numerical and scientific computing. The library provides a collection of robust, high performance libraries for mathematics, statistics, streams, utilities, and more.

For more information on the project, filing bug reports and feature requests, and guidance on how to develop [stdlib][stdlib], see the main project [repository][stdlib].

#### Community

[![Chat][chat-image]][chat-url]

---

## License

See [LICENSE][stdlib-license].


## Copyright

Copyright &copy; 2016-2026. The Stdlib [Authors][stdlib-authors].

</section>

<!-- /.stdlib -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[npm-image]: http://img.shields.io/npm/v/@stdlib/blas-base-drotg.svg
[npm-url]: https://npmjs.org/package/@stdlib/blas-base-drotg

[test-image]: https://github.com/stdlib-js/blas-base-drotg/actions/workflows/test.yml/badge.svg?branch=main
[test-url]: https://github.com/stdlib-js/blas-base-drotg/actions/workflows/test.yml?query=branch:main

[coverage-image]: https://img.shields.io/codecov/c/github/stdlib-js/blas-base-drotg/main.svg
[coverage-url]: https://codecov.io/github/stdlib-js/blas-base-drotg?branch=main

<!--

[dependencies-image]: https://img.shields.io/david/stdlib-js/blas-base-drotg.svg
[dependencies-url]: https://david-dm.org/stdlib-js/blas-base-drotg/main

-->

[chat-image]: https://img.shields.io/badge/zulip-join_chat-brightgreen.svg
[chat-url]: https://stdlib.zulipchat.com

[stdlib]: https://github.com/stdlib-js/stdlib

[stdlib-authors]: https://github.com/stdlib-js/stdlib/graphs/contributors

[umd]: https://github.com/umdjs/umd
[es-module]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules

[deno-url]: https://github.com/stdlib-js/blas-base-drotg/tree/deno
[deno-readme]: https://github.com/stdlib-js/blas-base-drotg/blob/deno/README.md
[umd-url]: https://github.com/stdlib-js/blas-base-drotg/tree/umd
[umd-readme]: https://github.com/stdlib-js/blas-base-drotg/blob/umd/README.md
[esm-url]: https://github.com/stdlib-js/blas-base-drotg/tree/esm
[esm-readme]: https://github.com/stdlib-js/blas-base-drotg/blob/esm/README.md
[branches-url]: https://github.com/stdlib-js/blas-base-drotg/blob/main/branches.md

[stdlib-license]: https://raw.githubusercontent.com/stdlib-js/blas-base-drotg/main/LICENSE

[blas]: http://www.netlib.org/blas

[blas-drotg]: https://www.netlib.org/lapack/explore-html/d7/dc5/group__rotg_gaafa91c51f75df6c3f2182032a221c2db.html#gaafa91c51f75df6c3f2182032a221c2db

[mdn-float64array]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array

[mdn-typed-array]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray

</section>

<!-- /.links -->
