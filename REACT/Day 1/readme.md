Day 1: How React thinks, JSX, components, props
Learn
• How React thinks: UI = f(state), one-way data flow, components are plain functions that re-run on every render
• Project setup with Vite + TypeScript (npm create vite@latest), folder structure, main.tsx, createRoot, StrictMode
• JSX rules: one root element, fragments <></>, className, {} expressions, self-closing tags, JSX compiles to jsx() calls
• Function components, props, typing props with a TypeScript type, default values via destructuring
• children and composition (a Card wrapper)
• Conditional rendering: &&, ternary, early return null
• Lists with .map() and keys: why keys must be stable and unique, why array index keys break
Angular to React
Angular
React
@Component class + template + module
One function returning JSX
@Input() / input()
Props (function arguments)
<ng-content>
children prop
@if / *ngIf
&&, ternary, early return
@for with track / *ngFor with trackBy
.map() with key
[class.active], [ngClass]
className with a template string or clsx
Angular CLI
Vite
Build: product card list
Fetch nothing yet. Hard-code 8 products in a typed array (id, title, price, rating, inStock, image). Build ProductCard, ProductList, and a Badge that uses children. Show "Out of stock" conditionally, a discount label only when price > 1000, and an empty state when the list is empty. Stretch: a Card layout component that takes header and footer props.
Interview questions
1.  What is React, and how is it different from a framework like Angular?
2.  What is JSX, and what does the browser actually receive?
3.  What is the virtual DOM? (Keep it short today; Day 7 goes deep.)
4.  Props vs state: who owns each, and can a child change its props?
5.  Why do lists need keys? What goes wrong with key={index}?
6.  What is children, and how is it like ng-content?
7.  Why does {count && <List/>} render 0 when count is 0?
8.  What does StrictMode do in development?