import loadable from 'react-loadable';
import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// import Cart from "./pages/Cart";
// import FullPizza from "./pages/FullPizza";
import Home from "./pages/Home";
// import NotFound from "./pages/NotFound";

import "./scss/app.scss";
import OutLayout from "./components/OutLayout/OutLayout";

  
// const Cart = React.lazy(() => import(/* webpackChunkName: "Cart" */ './pages/Cart'));

 const Cart = loadable({
  loader: () => import(/* webpackChunkName: "Cart" */ './pages/Cart'),
  loading: () => <div>Loading...</div>,
 })

const FullPizza = React.lazy(() => import(/* webpackChunkName: "FullPizza" */ './pages/FullPizza'));
const NotFound = React.lazy(() => import(/* webpackChunkName: "NotFound" */ './pages/NotFound'));

function App() {
  return (
    <Routes>
      <Route path="/" element={<OutLayout />}>
        <Route path="" element={<Home />} />
        <Route path="cart" element={<Suspense fallback={<div>Loading...</div>}> <Cart /> </Suspense>} />
        <Route path="pizzas/:id" element={<Suspense fallback={<div>Loading Pizza...</div>}> <FullPizza /> </Suspense>} />
        <Route path="*" element={<Suspense fallback={<div>Loading...</div>}> <NotFound /> </Suspense>} />
      </Route>
    </Routes>
  );
}

export default App;
